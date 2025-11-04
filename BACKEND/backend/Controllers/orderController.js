const Order = require('../Models/orderModel')
const User = require('../Models/userModel')


//placing order using COD

exports.placeOrder = async(req,res) =>{
    try{
        const {userId,items,amount,address} = req.body;
        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod:"COD",
            payment:false,
            date:Date.now()

        }
        const newOrder = new Order(orderData)
        await newOrder.save();
        res.json({status:true,message:"Order Placed"})

    }catch(error){
        res.json({status:false,message:error.message})
    }
}
exports.listAllOrders=async(req,res)=>{
    try{
    const orders=await Order.find()
 res.json({ success:true,message: "all orders", orders});
      } catch (err) {
        res.status(400).json({ message: "bad request", err });
      }
    }
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user // ✅ from token (auth middleware)
    const userOrders = await Order.find({ userId });

    if (!userOrders.length) {
      return res.json({ success: false, message: "No orders found" });
    }

    res.json({
      success: true,
      message: "User orders fetched successfully",
      orders: userOrders,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", err });
  }
};


// ✅ Delete Order by ID (Admin or User Cancel)
exports.deleteOrders = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const deletedOrder = await Order.findByIdAndDelete(orderId);
    if (!deletedOrder) {
      return res.json({ success: false, message: "Order not found" });
    }
    res.json({ success: true, message: "Order deleted successfully" });
  } catch (err) {
    res.status(400).json({ success: false, message: "Error deleting order", err });
}
};