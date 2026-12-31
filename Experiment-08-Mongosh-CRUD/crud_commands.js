use('abes_fsd_db');

// 1. CREATE
db.students.insertOne({ rollNo: '25ECE001', name: 'Kabir Sharma', branch: 'ECE', semester: 3 });
db.students.insertMany([
  { rollNo: '25ECE002', name: 'Priya Nair', branch: 'ECE', semester: 3 },
  { rollNo: '25ECE003', name: 'Devansh Gupta', branch: 'ECE', semester: 3 }
]);

// 2. READ
print('--- All Students ---');
printjson(db.students.find().toArray());

// 3. UPDATE
db.students.updateOne(
  { rollNo: '25ECE001' },
  { $set: { semester: 4, section: 'B' } }
);
print('--- After Update ---');
printjson(db.students.findOne({ rollNo: '25ECE001' }));

// 4. DELETE
db.students.deleteOne({ rollNo: '25ECE003' });
print('--- Remaining Count ---');
print(db.students.countDocuments());
