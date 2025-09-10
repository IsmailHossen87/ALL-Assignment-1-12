const express = require('express')
const jwt = require('jsonwebtoken')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb')
require('dotenv').config()

const port = process.env.PORT || 5000
const app = express()


app.use(cors({
  origin:['http://localhost:5173'],
  credentials:true
  }
))
app.use(express.json())
app.use(cookieParser())
const verifyToken = (req,res,next)=>{
  const token = req?.cookies?.Token
  if(!token){
    return res.status(401).send({message:'UnAuthorize'})
  }
  jwt.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
    if(err){
      return res.status(401).send({message:'UnAuthorize'})
    }
    console.log(decoded)
    req.user= decoded
    next()
  })
}

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.hg2ad.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
})

async function run() {
  try {
    await client.db('admin').command({ ping: 1 })
    console.log('Pinged your deployment. You successfully connected to MongoDB!')
    // start point            --------------
    const dbCollection = client.db('solo-db').collection('job')
// for tokennnnnnn
    app.post('/jote',async(req,res)=>{
      const user = req.body
      const token = jwt.sign(user,process.env.JWT_SECRET,{expiresIn:'2m-'})
      res
      .cookie('Token',token,{
        httpOnly:true,
        secure:false
      } )
      .send({sucess:true})
    })


    app.post('/jobs',async(req,res)=>{
      const jobs = req.body
      const result = await dbCollection.insertOne(jobs)
      res.send(result)
    })

    app.get('/getJob', async (req, res) => {
       // for searching data
      const { search } = req.query;
      let option = {};
      if (search) {
        option = { category: { $regex: search, $options: 'i' } }; // case-insensitive search
      }
      const result = await dbCollection.find(option).toArray();
      res.send(result);
    });


    // user diyye data search korar jonno
    app.get('/jobs/:email', verifyToken, async(req,res)=>{
      const email = req.params.email;
      // for token 
      if(req.user.email !== req.params.email){
        return res.status(403).send({message:'Forbidden Access'})
      }
      
      const query = {'buyer.email':email}
      const result = await dbCollection.find(query).toArray()
      res.send(result)
    })
    // delete
    app.delete('/job/:id',async(req,res)=>{
      const id = req.params.id;
      const query = {_id:new ObjectId(id)}
      const result = await dbCollection.deleteOne(query)
      res.send(result)
    })
    // update korar jonno khuje ber kora + details
    app.get('/update/:id',async(req,res)=>{
      const id = req.params.id;
      const query= {_id: new ObjectId(id)}
      const result = await dbCollection.findOne(query)
      res.send(result)
    })
    // finally update
    app.put('/update-job/:id',async(req,res)=>{
      const id = req.params.id;
      const update = req.body;
      const query ={_id: new ObjectId(id)}
      const finallyUpdate ={
        $set:update
      }
      const result = await dbCollection.updateOne(query,finallyUpdate)
      res.send(result)
    })

  } finally {
    // Ensures that the client will close when you finish/error
  }
}
run().catch(console.dir)
app.get('/', (req, res) => {
  res.send('Hello from SoloSphere Server....')
})

app.listen(port, () => console.log(`Server running on port ${port}`))
