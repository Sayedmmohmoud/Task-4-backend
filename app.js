const {mongoClinet}= require('mongodb');
const url = 'mongodb://localhost:27017';
const client = new mongoClinet(url);
const dbNmae = 'task-manager';
  
async function Adduser(){
    try{
        await client.conect();
        console.log('Connected to MongoDB');
        const db = client.db(dbNmae);
        const collection = db.collection('users');
        const result = await collection.insertOne({
            name:'Sayed',
            age : 20,
            city : 'Cairo'
        })
        console.log('User added with ID:', result.insertedId);
       const result2 = await collection.insertOne({
            name:'Ali',
            age : 25,
            city : 'Alex'
        })
        console.log('User added with ID:', result2.insertedId); 
      
         AddNewUser(collection);
         FindUser(collection, '64a9c8e5b1d3c2f1a2b3c4d');
        find(collection);
        findLimit(collection);
         update(collection, '64a9c8e5b1d3c2f1a2b3c4d');
         updateMany(collection);    
         deleteUser(collection, '64a9c8e5b1d3c2f1a2b3c4d');
         deleteMany(collection);


    }  
    
   
    catch (error) {
        console.error('Error adding user:', error);

    }
}

Adduser();

async function  AddNewUser (collection){
    const reuslt = await collection.insertMany([
        {
            name:'Sayed',
            age : 20,
            city : 'Cairo'
        },
        {
            name:'Ali',
            age : 25,
            city : 'Alex'
        },
        {
            name:'Omar',
            age : 30,
            city : 'Giza'
        },
        {
            name:'Ahmed',
            age : 35,
            city : 'Aswan'

        },
        {
            name:'Hassan',
            age : 40,
            city : 'Luxor'
        },
        {
            name:'Youssef',
            age : 45,
            city : 'Mansoura'
        },
        {
            name:'Mohamed',
            age : 50,
            city : 'Tanta'
        },
        {
            name:'Abdallah',
            age : 55,
            city : 'Ismailia'
        },
        {
            name:'Mostafa',
            age : 60,
            city : 'Port Said'
        },
        {
            name:'Khaled',
            age : 27,
            city : 'Suez'
        },
        {
            name:'Omar',
            age : 27,
            city : 'Fayoum'
        },
        {
            name:'Sami',
            age : 27,
            city : 'Beni Suef'
        },
        {
            name:'Adel',
            age : 27,
            city : 'Minya'

        },
        {
            name:'Hany',
            age : 27,
            city : 'Assiut'
        }
    ])

    console.log('Users added with IDs:', reuslt.insertedCount);
}


async function find (collection){
    const users = await collection.find({age:27}).toArray();
    console.log('Users found:', users);

}

async function findLimit (collection){
    const users = await collection.find({age:27}).limit(3).toArray();
    console.log('Users found:', users);

}



async function FindUser(collection, id ){
    const user = await collection.findOne({_id: new ObjectId(id)});
    console.log('User found:', user);
}


async function find (collection){
    const users = await collection.countDocuments({age:27}) ;
    console.log('Users found:', users);

}


async function update(collection, id){
    const result = await collection.updateOne(
        { _id: new ObjectId(id)},
        { $set: {name: 'Updated Name'} },
        { $inc: {age: 100} }
)
console.log('User updated:', result.modifiedCount);
}


async function updateMany(collection){
    const result = await collection.updateMany(
        {},
        {$inc: {age: 100}  }

    )
    console.log('Users updated:', result.modifiedCount);
}



async function deleteUser(collection , id ){
    const result = await collection.deleteOne({_id: new ObjectId(id)});
    console.log('User deleted:', result.deletedCount);

}

async function deleteMany(collection){
    const result = await collection.deleteMany({age:127});
    console.log('Users deleted:', result.deletedCount);
}