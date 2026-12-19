const mongodb = require("mongoose")
const bcrypt = require("bcryptjs")

const CreateSchema = new mongodb.Schema.create({
    name: {
        type: String,
        require: [true, "Name is require For registration"]
    },
    email: {
        type: String,
        require: [true, "email is require For registration"],
        trim: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Please provide a valid email address'],
        lowercase: true
    },
    DOB: {
        type: Date,
        requierd: [true, "DOB is required For Registration"],
    },

    Business: {
        type: String,
        require: [true, "Business require For registration"]

    },
    password: {
        type: String,
        require: [true, "Password must be required"],
        minlenght: [8, "Password Content Atleast 8 Charactar"],
        select: false
    }
}, {
    timestamps: true
})

CreateSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return
    }

    const hash = await bcrypt.hash(this.password, 10)
    this.password = hash
})

CreateSchema.methods.comparePassword = async function (password) {
    return bcrypt.compare(password, this.password)
}

const SellerData = mongodb.model("Seller", CreateSchema)

module.exports = SellerData 