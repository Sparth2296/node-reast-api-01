

const schema = require('../model/schema')


module.exports.adminUser = async (req , res)=>{
    try {
        const data = req.body;

        console.log(data);

        const saveData = await  schema.create(data);

        res.status(201).json({ message: 'Data received successfully', data: saveData });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

module.exports.getAllUser = async (req , res)=>{
    try {



        const allUser = await schema.find();
        res.status(200).json({ message: 'Data received successfully', allUser });

        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}


module.exports.updateUser = async (req , res)=>{
    try {

        const id = req.params.id;

        const updatedUser = await schema.findByIdAndUpdate(id, req.body, {new : true});

        res.status(200).json({message : 'user updated successfully', updatedUser})

    } catch (error) {
        console.log(error);
        res.status(500).json({message : 'internal server error'})

    }
}


module.exports.deleteUser = async (req , res )=>{
    try {


        const deleteID = req.params.id;


        const deleteUserData = await schema.findByIdAndDelete(deleteID);

        res.status(200).json({message : "user deleted successfully", deleteUserData })


    } catch (error) {
        console.log(error);
        res.status(500).json({message : "internal server error"})
        
    }
}

