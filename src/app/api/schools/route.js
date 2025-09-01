// import { NextRequest, NextResponse } from 'next/server';
// import pool from '@/lib/db';
// import { writeFile } from 'fs/promises';
// import path from 'path';
// import { mkdir } from 'fs/promises';

// // GET - Fetch all schools
// export async function GET() {
//   try {
//     const [rows] = await pool.execute('SELECT * FROM schools ORDER BY id DESC');
//     return NextResponse.json({ schools: rows });
//   } catch (error) {
//     console.error('Database error:', error);
//     return NextResponse.json({ error: 'Database error' }, { status: 500 });
//   }
// }

// // POST - Add new school
// export async function POST(request) {
//   try {
//     const formData = await request.formData();
    
//     // Extract form fields
//     const name = formData.get('name');
//     const address = formData.get('address');
//     const city = formData.get('city');
//     const state = formData.get('state');
//     const contact = formData.get('contact');
//     const email_id = formData.get('email_id');
//     const image = formData.get('image');

//     // Handle image upload
//     let imagePath = null;
//     if (image && image.size > 0) {
//       const bytes = await image.arrayBuffer();
//       const buffer = Buffer.from(bytes);
      
//       // Create directory if it doesn't exist
//       const uploadDir = path.join(process.cwd(), 'public/schoolimages');
//       try {
//         await mkdir(uploadDir, { recursive: true });
//       } catch (error) {
//         // Directory already exists
//       }
      
//       // Create unique filename
//       const filename = Date.now() + '-' + image.name;
//       const filepath = path.join(uploadDir, filename);
      
//       await writeFile(filepath, buffer);
//       imagePath = `/schoolimages/${filename}`;
//     }

//     // Insert into database
//     const [result] = await pool.execute(
//       'INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
//       [name, address, city, state, contact, email_id, imagePath]
//     );

//     return NextResponse.json({
//       message: 'School added successfully',
//       id: result.insertId
//     });
    
//   } catch (error) {
//     console.error('Error adding school:', error);
//     return NextResponse.json({
//       error: 'Failed to add school: ' + error.message
//     }, { status: 500 });
//   }
// }


// POST - Add new school (Production ready)
import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET - Fetch all schools
export async function GET() {
  try {
    const [rows] = await pool.execute('SELECT * FROM schools ORDER BY id DESC');
    return NextResponse.json({ schools: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

// POST - Add new school
export async function POST(request) {
  try {
    const formData = await request.formData();
    
    const name = formData.get('name');
    const address = formData.get('address');
    const city = formData.get('city');
    const state = formData.get('state');
    const contact = formData.get('contact');
    const email_id = formData.get('email_id');
    
    // Skip image upload for Vercel deployment
    const imagePath = null;

    const [result] = await pool.execute(
      'INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, address, city, state, contact, email_id, imagePath]
    );

    return NextResponse.json({
      message: 'School added successfully',
      id: result.insertId
    });
    
  } catch (error) {
    console.error('Error adding school:', error);
    return NextResponse.json({
      error: 'Failed to add school: ' + error.message
    }, { status: 500 });
  }
}

