import { auth } from '@/auth';
import { getDb } from '@/lib/mongodb';
import { CategorySchema } from '@/lib/models';
import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = await getDb();
  const items = await db
    .collection('categories')
    .find({ authorEmail: email })
    .sort({ createdAt: -1 })
    .toArray();

  return NextResponse.json(items);
}

export async function POST(request: Request) {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const result = CategorySchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      {
        error: result.success
          ? 'Invalid record ID'
          : result.error.issues
              .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
              .join('; '),
      },
      { status: 400 },
    );
  }

  const db = await getDb();
  const item = await db.collection('categories').insertOne({
    ...result.data,
    authorEmail: email,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(
    { _id: item.insertedId.toString() },
    { status: 201 },
  );
}

export async function PUT(request: Request) {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const id = body?._id;
  const result = CategorySchema.safeParse(body);

  if (typeof id !== 'string' || !ObjectId.isValid(id) || !result.success) {
    return NextResponse.json(
      {
        error: result.success
          ? 'Invalid record ID'
          : result.error.issues
              .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
              .join('; '),
      },
      { status: 400 },
    );
  }

  const db = await getDb();
  const updated = await db
    .collection('categories')
    .updateOne(
      { _id: new ObjectId(id), authorEmail: email },
      { $set: result.data },
    );

  if (!updated.matchedCount) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get('id');

  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  const db = await getDb();
  const deleted = await db.collection('categories').deleteOne({
    _id: new ObjectId(id),
    authorEmail: email,
  });

  if (!deleted.deletedCount) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
