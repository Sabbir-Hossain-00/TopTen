// user : TopTenData
// pass : ecYSqxrqhvWVqcHm

const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://TopTenData:ecYSqxrqhvWVqcHm@cluster0.vlrcl7k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const dbConnect = (collectionName)=>{
    return  client.db("TopTenData").collection(collectionName)
}
export default dbConnect ;