import { useRef, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import {
  Alert,
  ConfirmModal,
  EmptyState,
  ErrorState,
  Input,
  Loading,
  Modal,
  Pagination,
  Select,
  Table,
  SortableHeader,
  Textarea,
} from '../../components/ui';
import useAsync from '../../hooks/useAsync';
import useCollection from '../../hooks/useCollection';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import {
  bodyToText,
  createAnnouncement,
  deleteAnnouncement,
  getAllAnnouncements,
  publishAnnouncement,
  unpublishAnnouncement,
  updateAnnouncement,
  toSlug,
  ANNOUNCEMENT_CATEGORIES,
} from '../../services/announcementService';
import { formatDate } from '../../utils/format';
import './AnnouncementsAdminPage.css';

const PAGE_SIZE = 10;

const EMPTY = {
  title: '',
  category: 'Advisory',
  date: new Date().toISOString().slice(0, 10),
  author: '',
  summary: '',
  body: '',
  tags: '',
};

/**
 * Announcement management. Administrator only.
 *
 * Agencies submit data; the regional office speaks for the region, so only
 * an administrator issues announcements. A draft stays inside the portal
 * until it is published, at which point it appears on the public site.
 */
export default function AnnouncementsAdminPage() {
  useDocumentTitle('Announcements');

  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [notice, setNotice] = useState(null);

  const announcements = useAsync(() => getAllAnnouncements(), [version]);
  const refresh = () => setVersion((v) => v + 1);

  const collection = useCollection(announcements.data || [], {
    searchFields: ['title', 'summary', 'author', 'category'],
    filterFields: { category: 'category', status: 'status' },
    initialSort: { field: 'date', direction: 'desc' },
    pageSize: PAGE_SIZE,
  });

  const togglePublished = async (record) => {
    if (record.status === 'published') {
      await unpublishAnnouncement(record.id);
      setNotice({
        variant: 'info',
        title: 'Announcement unpublished',
        message: `"${record.title}" has been removed from the public site and returned to draft.`,
      });
    } else {
      await publishAnnouncement(record.id);
      setNotice({
        variant: 'success',
        title: 'Announcement published',
        message: `"${record.title}" is now live on the public site.`,
      });
    }
    refresh();
  };

  const handleDelete = async () => {
    const target = removing;
    setRemoving(null);
    await deleteAnnouncement(target.id);
    setNotice({
      variant: 'info',
      title: 'Announcement deleted',
      message: `"${target.title}" has been removed.`,
    });
    refresh();
  };

  const published = (announcements.data || []).filter(
    (item) => item.status === 'published'
  ).length;
  const drafts = (announcements.data || []).length - published;

  return (
    <div className="portal-page">
      <div className="portal-page__header">
        <div>
          <h1 className="portal-page__title">Announcements</h1>
          <p className="portal-page__lead">
            Advisories, news releases, bid notices, vacancies and Council
            resolutions. Published items appear on the public site at once;
            drafts stay inside the portal.
          </p>
        </div>

        <div className="portal-page__control">
          <button
            type="button"
            className="btn btn--primary btn--md"
            onClick={() => setEditing({ ...EMPTY })}
          >
            <span className="btn__icon" aria-hidden="true">
              <Plus size={16} />
            </span>
            <span className="btn__label">Create an announcement</span>
          </button>
        </div>
      </div>

      {notice ? (
        <Alert
          variant={notice.variant}
          title={notice.title}
          onDismiss={() => setNotice(null)}
        >
          <p>{notice.message}</p>
        </Alert>
      ) : null}

      {announcements.data ? (
        <p className="ann-count">
          <strong>{published}</strong> published on the public site,{' '}
          <strong>{drafts}</strong> {drafts === 1 ? 'draft' : 'drafts'} not yet
          visible.
        </p>
      ) : null}

      <div className="admin-filters">
        <div className="admin-filters__search">
          <label className="filter-bar__label" htmlFor="ann-search">
            Search announcements
          </label>
          <div className="search-input">
            <Search className="search-input__icon" size={18} aria-hidden="true" />
            <input
              id="ann-search"
              type="search"
              className="control search-input__control"
              placeholder="Title, summary or issuing office"
              value={collection.search}
              onChange={(event) => collection.setSearch(event.target.value)}
            />
          </div>
        </div>

        <Select
          label="Category"
          placeholder="All categories"
          options={ANNOUNCEMENT_CATEGORIES}
          value={collection.filters.category || ''}
          onChange={(event) => collection.setFilter('category', event.target.value)}
          fieldClassName="u-mb-0"
        />

        <Select
          label="Status"
          placeholder="All statuses"
          options={[
            { value: 'published', label: 'Published' },
            { value: 'draft', label: 'Draft' },
          ]}
          value={collection.filters.status || ''}
          onChange={(event) => collection.setFilter('status', event.target.value)}
          fieldClassName="u-mb-0"
        />
      </div>

      {announcements.loading ? <Loading label="Loading announcements" /> : null}
      {announcements.error ? <ErrorState onRetry={announcements.reload} /> : null}

      {announcements.data && collection.totalItems === 0 ? (
        <EmptyState
          title="No announcements match your search"
          description="Try a different search term, or clear the filters."
          action={
            collection.isFiltered ? (
              <button
                type="button"
                className="btn btn--secondary btn--md"
                onClick={collection.clearAll}
              >
                <span className="btn__label">Clear filters</span>
              </button>
            ) : null
          }
        />
      ) : null}

      {collection.totalItems > 0 ? (
        <>
          <Table caption="Announcements, with category, date and publication status">
            <thead>
              <tr>
                <SortableHeader
                  label="Title"
                  field="title"
                  sortField={collection.sort.field}
                  sortDirection={collection.sort.direction}
                  onSort={collection.toggleSort}
                />
                <SortableHeader
                  label="Category"
                  field="category"
                  sortField={collection.sort.field}
                  sortDirection={collection.sort.direction}
                  onSort={collection.toggleSort}
                  width="10rem"
                />
                <SortableHeader
                  label="Date"
                  field="date"
                  sortField={collection.sort.field}
                  sortDirection={collection.sort.direction}
                  onSort={collection.toggleSort}
                  width="10rem"
                />
                <th scope="col" className="is-compact">
                  Status
                </th>
                <th scope="col" className="is-actions">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {collection.items.map((record) => (
                <tr key={record.id}>
                  <th scope="row">
                    <span className="ann-title">{record.title}</span>
                    <span className="ann-summary">{record.summary}</span>
                    <span className="ann-author">{record.author}</span>
                  </th>
                  <td>{record.category}</td>
                  <td className="is-compact">{formatDate(record.date)}</td>
                  <td className="is-compact">
                    <span className={`ann-status ann-status--${record.status}`}>
                      {record.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="is-actions">
                    <div className="table__actions">
                      <button
                        type="button"
                        className="btn btn--link"
                        onClick={() =>
                          setEditing({ ...record, body: bodyToText(record.body) })
                        }
                      >
                        <span className="btn__icon" aria-hidden="true">
                          <Pencil size={14} />
                        </span>
                        <span className="btn__label">
                          Edit
                          <span className="u-visually-hidden">
                            {' '}
                            {record.title}
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        className="btn btn--link"
                        onClick={() => togglePublished(record)}
                      >
                        <span className="btn__icon" aria-hidden="true">
                          {record.status === 'published' ? (
                            <EyeOff size={14} />
                          ) : (
                            <Eye size={14} />
                          )}
                        </span>
                        <span className="btn__label">
                          {record.status === 'published'
                            ? 'Unpublish'
                            : 'Publish'}
                          <span className="u-visually-hidden">
                            {' '}
                            {record.title}
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        className="btn btn--link"
                        onClick={() => setRemoving(record)}
                      >
                        <span className="btn__icon" aria-hidden="true">
                          <Trash2 size={14} />
                        </span>
                        <span className="btn__label">
                          Delete
                          <span className="u-visually-hidden">
                            {' '}
                            {record.title}
                          </span>
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <Pagination
            currentPage={collection.page}
            totalPages={collection.totalPages}
            totalItems={collection.totalItems}
            pageSize={PAGE_SIZE}
            onPageChange={collection.setPage}
            label="Announcements"
          />
        </>
      ) : null}

      <AnnouncementForm
        record={editing}
        onClose={() => setEditing(null)}
        onSaved={(saved, wasNew, wasPublished) => {
          setEditing(null);
          setNotice({
            variant: 'success',
            title: wasNew ? 'Announcement created' : 'Announcement updated',
            message: wasPublished
              ? `"${saved.title}" is now live on the public site.`
              : `"${saved.title}" has been saved as a draft. It is not yet visible to the public.`,
          });
          refresh();
        }}
      />

      <ConfirmModal
        isOpen={Boolean(removing)}
        onClose={() => setRemoving(null)}
        onConfirm={handleDelete}
        title="Delete this announcement?"
        description={removing?.title || ''}
        confirmLabel="Delete announcement"
      >
        <p>
          This cannot be undone. If the announcement has been published, anyone
          holding a link to it will get a page-not-found instead. Unpublish it
          rather than deleting it if you only want it off the site for now.
        </p>
      </ConfirmModal>
    </div>
  );
}

/** Create and edit form. */
function AnnouncementForm({ record, onClose, onSaved }) {
  const isNew = record && !record.id;
  const [values, setValues] = useState(record || EMPTY);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  const [seededFor, setSeededFor] = useState(null);
  if (record && seededFor !== (record.id || 'new')) {
    setSeededFor(record.id || 'new');
    setValues(record.id ? record : EMPTY);
    setErrors({});
    setFailure(null);
  }

  if (!record) return null;

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const save = async (publish) => {
    setFailure(null);
    setBusy(true);

    try {
      const saved = record.id
        ? await updateAnnouncement(record.id, values, { publish })
        : await createAnnouncement(values, { publish });
      onSaved(saved, !record.id, saved.status === 'published');
    } catch (error) {
      setFailure(error.message);
      if (error.errors) {
        setErrors(error.errors);
        const first = Object.keys(error.errors)[0];
        formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      }
    } finally {
      setBusy(false);
    }
  };

  const alreadyPublished = record.status === 'published';

  return (
    <Modal
      isOpen={Boolean(record)}
      onClose={onClose}
      size="lg"
      title={isNew ? 'Create an announcement' : 'Edit announcement'}
      description={
        isNew
          ? 'Save it as a draft to review first, or publish it straight away.'
          : record.title
      }
      footer={
        <div className="btn-group btn-group--end">
          <button
            type="button"
            className="btn btn--subtle btn--md"
            onClick={onClose}
            disabled={busy}
          >
            <span className="btn__label">Cancel</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--md"
            onClick={() => save(false)}
            disabled={busy}
          >
            <span className="btn__label">
              {alreadyPublished ? 'Save and unpublish' : 'Save as draft'}
            </span>
          </button>
          <button
            type="button"
            className="btn btn--primary btn--md"
            onClick={() => save(true)}
            disabled={busy}
          >
            <span className="btn__label">
              {busy ? 'Saving…' : alreadyPublished ? 'Save changes' : 'Publish'}
            </span>
          </button>
        </div>
      }
    >
      {failure ? (
        <Alert variant="error" title="Could not save the announcement">
          <p>{failure}</p>
        </Alert>
      ) : null}

      <form ref={formRef} onSubmit={(event) => event.preventDefault()} noValidate>
        <Input
          label="Title"
          name="title"
          required
          value={values.title}
          onChange={setField('title')}
          error={errors.title}
          hint={
            values.title
              ? `Web address: /announcements/${
                  alreadyPublished ? record.slug : toSlug(values.title)
                }`
              : 'The web address is built from the title.'
          }
        />

        <div className="field-row field-row--2">
          <Select
            label="Category"
            name="category"
            required
            options={ANNOUNCEMENT_CATEGORIES}
            value={values.category}
            onChange={setField('category')}
            error={errors.category}
          />
          <Input
            label="Date"
            name="date"
            type="date"
            required
            value={values.date}
            onChange={setField('date')}
            error={errors.date}
            hint="The date the announcement was issued."
          />
        </div>

        <Input
          label="Issuing division or office"
          name="author"
          required
          value={values.author}
          onChange={setField('author')}
          error={errors.author}
          hint="For example Policy Formulation and Planning Division."
        />

        <Textarea
          label="Summary"
          name="summary"
          required
          rows={2}
          value={values.summary}
          onChange={setField('summary')}
          error={errors.summary}
          hint="One or two sentences. This is what appears in the announcement list and on the home page."
        />

        <Textarea
          label="Announcement text"
          name="body"
          required
          rows={10}
          value={values.body}
          onChange={setField('body')}
          error={errors.body}
          hint="Leave a blank line between paragraphs. Write plainly, as you would in an office memorandum."
        />

        <Input
          label="Tags"
          name="tags"
          value={
            Array.isArray(values.tags) ? values.tags.join(', ') : values.tags
          }
          onChange={setField('tags')}
          error={errors.tags}
          hint="Optional, separated by commas. For example: RDC IX, Procurement."
        />

        {alreadyPublished ? (
          <Alert variant="info" title="This announcement is published">
            <p className="u-mb-0">
              Its web address stays the same when you edit it, so links
              already shared keep working.
            </p>
          </Alert>
        ) : null}
      </form>
    </Modal>
  );
}
