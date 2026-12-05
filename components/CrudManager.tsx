'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import PageHeading from './PageHeading';
import Panel from './Panel';

type Field = {
  name: string;
  label: string;
  multiline?: boolean;
  required?: boolean;
};

type Item = {
  _id: string;
  [key: string]: string;
};

type Props = {
  title: string;
  endpoint: string;
  fields: Field[];
};

export default function CrudManager({ title, endpoint, fields }: Props) {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(endpoint, { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(setItems)
      .catch(() => setMessage('Unable to load records. Please sign in.'))
      .finally(() => setLoading(false));
  }, [endpoint]);

  async function refresh() {
    const response = await fetch(endpoint, { cache: 'no-store' });
    if (!response.ok) throw new Error('Unable to refresh records.');
    setItems(await response.json());
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');

    try {
      const data = Object.fromEntries(
        fields.map((field) => [field.name, form[field.name] ?? '']),
      );

      const response = await fetch(endpoint, {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, _id: editing }),
      });

      if (!response.ok) {
        const error: { error?: string } = await response
          .json()
          .catch(() => ({}));
        throw new Error(error.error ?? 'Unable to save. Check your input.');
      }

      setForm({});
      setEditing('');
      await refresh();
      setMessage('Saved successfully.');
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Something went wrong.',
      );
    } finally {
      setBusy(false);
    }
  }

  function edit(item: Item) {
    setEditing(item._id);
    setForm(
      Object.fromEntries(
        fields.map((field) => [field.name, item[field.name] ?? '']),
      ),
    );
    setMessage('Editing selected record.');
  }

  async function remove(id: string) {
    if (!window.confirm('Delete this record?')) return;

    setBusy(true);

    try {
      const response = await fetch(`${endpoint}?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error();

      setEditing('');
      setForm({});
      await refresh();
      setMessage('Deleted successfully.');
    } catch {
      setMessage('Unable to delete record.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto max-w-5xl p-6 text-gray-900">
      <PageHeading title={title} />

      <form
        onSubmit={save}
        className="space-y-4 rounded-lg border border-gray-400 bg-white p-6"
      >
        <h2 className="text-xl font-semibold">
          {editing ? 'Edit record' : 'Create record'}
        </h2>

        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="mb-1 block font-medium">
              {field.label}
            </label>

            {field.multiline ? (
              <textarea
                id={field.name}
                required={field.required !== false}
                value={form[field.name] ?? ''}
                onChange={(event) =>
                  setForm({ ...form, [field.name]: event.target.value })
                }
                className="w-full rounded border border-gray-500 p-3"
                rows={4}
              />
            ) : (
              <input
                id={field.name}
                required={field.required !== false}
                value={form[field.name] ?? ''}
                onChange={(event) =>
                  setForm({ ...form, [field.name]: event.target.value })
                }
                className="w-full rounded border border-gray-500 p-3"
              />
            )}
          </div>
        ))}

        <div className="flex flex-wrap gap-3">
          <button
            disabled={busy}
            className="rounded bg-[#24543D] px-5 py-3 text-white"
          >
            {busy ? 'Please wait...' : editing ? 'Update' : 'Create'}
          </button>

          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing('');
                setForm({});
              }}
              className="rounded border border-gray-500 px-5 py-3"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <p role="status" aria-live="polite" className="my-4">
        {message}
      </p>

      {loading && <p>Loading records...</p>}

      {!loading && items.length === 0 && (
        <p>No records found. Create your first one above.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item._id}>
            <Panel>
              {fields.map((field) => (
                <div key={field.name} className="mb-3">
                  <p className="font-semibold">{field.label}</p>
                  <p className="whitespace-pre-wrap break-words">
                    {item[field.name]}
                  </p>
                </div>
              ))}

              <div className="flex gap-3">
                <button
                  disabled={busy}
                  onClick={() => edit(item)}
                  className="rounded bg-[#24543D] px-4 py-2 text-white"
                >
                  Edit
                </button>

                <button
                  disabled={busy}
                  onClick={() => remove(item._id)}
                  className="rounded bg-red-800 px-4 py-2 text-white"
                >
                  Delete
                </button>
              </div>
            </Panel>
          </div>
        ))}
      </div>
    </section>
  );
}
