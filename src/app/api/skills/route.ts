import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';
import { isAdminAuthorized } from '@/lib/admin-auth';

export async function GET() {
  try {
    await dbConnect();

    const skills = await Skill.find({}).sort({ category: 1, level: -1 });

    return NextResponse.json(skills);
  } catch (error) {
    console.error('Skills API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch skills' },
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

    const skillData = await request.json();

    // Basic validation
    if (!skillData.name || !skillData.category) {
      return NextResponse.json(
        { error: 'Name and category are required' },
        { status: 400 }
      );
    }

    // Create new skill
    const skill = new Skill({
      category: skillData.category,
      name: skillData.name,
      level: skillData.level || 50,
      icon: skillData.icon,
    });

    const savedSkill = await skill.save();

    return NextResponse.json(savedSkill, { status: 201 });
  } catch (error) {
    console.error('Skills API error:', error);
    return NextResponse.json(
      { error: 'Failed to create skill' },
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
    const skillData = await request.json();

    if (!skillData.id || !skillData.name || !skillData.category) {
      return NextResponse.json(
        { error: 'ID, name and category are required' },
        { status: 400 }
      );
    }

    const updatedSkill = await Skill.findByIdAndUpdate(
      skillData.id,
      {
        category: skillData.category,
        name: skillData.name,
        level: skillData.level || 50,
        icon: skillData.icon,
      },
      { new: true, runValidators: true }
    );

    if (!updatedSkill) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    }

    return NextResponse.json(updatedSkill);
  } catch (error) {
    console.error('Skills API error:', error);
    return NextResponse.json(
      { error: 'Failed to update skill' },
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
      return NextResponse.json({ error: 'Skill ID is required' }, { status: 400 });
    }

    const deletedSkill = await Skill.findByIdAndDelete(id);
    if (!deletedSkill) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    console.error('Skills API error:', error);
    return NextResponse.json(
      { error: 'Failed to delete skill' },
      { status: 500 }
    );
  }
}