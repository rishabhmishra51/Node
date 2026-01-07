const {MongoClient} = require("mongodb")

const url="mongodb+srv://NodewithMongoDB:8pkKSlfyMhMkatiO@nodewithmongodb.tdjsh4e.mongodb.net/?appName=NodewithMongoDB8pkKSlfyMhMkatiO"

const client=new MongoClient(url);
const dbName='HelloWorld'

async function main() {
  await client.connect();
  console.log("Connected successfully to server");

  const db = client.db(dbName);
  const collection = db.collection("user");

  // insert data
  // const data={
  //    firstname:"Rajendra",
  //    lastname:"Yadav",
  //    city:"Lucknow",
  //    phoneNumber:"8354753242"
  // };
  // const innerResult=await collection.insertMany([data]);
  // console.log("Inserted document =>",innerResult);
  

 //Read
//  const findResult = await collection.find({}).toArray();
// console.log('Found documents =>', findResult);

//count All
const  countResult=await collection.countDocuments({});
console.log("count of documents in the user collections=>",countResult);

//find
const result=await collection.find({firstname:"Rishabh"}).toArray();
console.log(result);


  return "done.";
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());