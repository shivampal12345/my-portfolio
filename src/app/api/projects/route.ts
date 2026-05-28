import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Project from '@/lib/models/Project';
import { isAdminAuthorized } from '@/lib/admin-auth';

function normalizeExternalUrl(value: unknown) {
  if (typeof value !== 'string') return undefined;

  const trimmed = value.trim();
  if (!trimmed) return undefined;

  // Keep valid absolute URLs as-is; add https:// for bare domains.
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

export async function GET() {
  try {
    await dbConnect();

    const projects = await Project.find({}).sort({ createdAt: 1, _id: 1 });

    return NextResponse.json(projects);
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthorized(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();

    const projectData = await request.json();

    // Basic validation
    if (!projectData.title || !projectData.description) {
      return NextResponse.json(
        { error: 'Title and description are required' },
        { status: 400 }
      );
    }

    // Create new project
    const project = new Project({
      title: projectData.title,
      description: projectData.description,
      technologies: projectData.technologies || [],
      githubUrl: normalizeExternalUrl(projectData.githubUrl),
      liveUrl: normalizeExternalUrl(projectData.liveUrl),
      image: projectData.image,
    });

    const savedProject = await project.save();

    return NextResponse.json(savedProject, { status: 201 });
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthorized(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const projectData = await request.json();

    if (!projectData.id || !projectData.title || !projectData.description) {
      return NextResponse.json(
        { error: 'ID, title and description are required' },
        { status: 400 }
      );
    }

    const updatedProject = await Project.findByIdAndUpdate(
      projectData.id,
      {
        title: projectData.title,
        description: projectData.description,
        technologies: projectData.technologies || [],
        githubUrl: normalizeExternalUrl(projectData.githubUrl),
        liveUrl: normalizeExternalUrl(projectData.liveUrl),
        image: projectData.image,
      },
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json(updatedProject);
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAdminAuthorized(request))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    const deletedProject = await Project.findByIdAndDelete(id);
    if (!deletedProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}
