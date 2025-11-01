const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 3000;

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

app.get("/", (req, res) => {
  res.send("crud server running ");
});

//middleware
app.use(cors());
app.use(express.json());

//simpleCrudUser-->username
// tIXKxR4TT4SrIcFP-->password
// const uri = "mongodb+srv://<db_username>:<db_password>@flash0.nw85ito.mongodb.net/?appName=Flash0";

const uri =
  "mongodb+srv://simpleCrudUser:tIXKxR4TT4SrIcFP@flash0.nw85ito.mongodb.net/?appName=Flash0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    const usersDB = client.db("usersDB");
    const UsersCollection = usersDB.collection("newUsers");

    //add database related api here
    app.post("/users", async (req, res) => {
      const newUser = req.body;
      const result = await UsersCollection.insertOne(newUser);
      res.send(result);
    });

    //cursor
    app.get("/users", async (req, res) => {
      const cursor = UsersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    //delete
    app.delete("/users/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await UsersCollection.deleteOne(query);
      res.send(result);
    });

    //specific one detected by id
    app.get("/users/:id", async (req, res) => {
      const id = req.params.id;
      console.log("need users id", id);
      const query = { _id: new ObjectId(id) };
      const result = await UsersCollection.findOne(query);
      res.send(result);
    });

    //patch
    app.patch("/users/:id", async (req, res) => {
      const id = req.params.id;
      const updatedUser = req.body;
      const query = { _id: new ObjectId(id) };
      const update = {
        $set: {
          name: updatedUser.name,
          email: updatedUser.email,
        },
      };
      const options = {};
      const result = await UsersCollection.updateOne(query, update, options);
      res.send(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`crud port running ${port}`);
});
