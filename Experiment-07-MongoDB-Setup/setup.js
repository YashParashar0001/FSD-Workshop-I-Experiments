// Run in mongosh: mongosh < setup.js
use('abes_fsd_db');

db.createCollection('students', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['rollNo', 'name', 'branch'],
      properties: {
        rollNo: { bsonType: 'string' },
        name: { bsonType: 'string' },
        branch: { bsonType: 'string' },
        semester: { bsonType: 'int' }
      }
    }
  }
});

db.createCollection('courses');

print('Databases:', db.adminCommand({ listDatabases: 1 }).databases.map(d => d.name));
print('Collections in abes_fsd_db:', db.getCollectionNames());
