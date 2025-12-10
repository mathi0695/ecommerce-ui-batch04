import { Box, Button, Divider, Modal, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material"
import { useSelector } from "react-redux"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Cart() {

    let productList = useSelector(state=>state.cart.productList)
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false)
    const [isProcessing, setIsProcessing] = useState(false)
    const navigate = useNavigate()


    function calculateSubTotal(){
                let subTotal = 0;
        productList.forEach(item=>{
            subTotal = subTotal + (item.price*(item.quantity?item.quantity:1))
        })

        return subTotal
    }


    function calculateShippingFeeandTotal(){
       let subtotal = calculateSubTotal()

       let shippingFee =  subtotal*10/100

      let total = subtotal+shippingFee

      return {shippingFee,total}
    }

    function handleProceedToCheckout() {
        setIsCheckoutModalOpen(true)
    }

    function handleCloseModal() {
        setIsCheckoutModalOpen(false)
    }

    async function handlePayNow() {
        setIsProcessing(true)
        try {
            const apiAddress = import.meta.env.VITE_API_URL
            const orderData = {
                products: productList.map(item => ({
                    productId: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity || 1
                })),
                subtotal: calculateSubTotal(),
                shippingFee: calculateShippingFeeandTotal().shippingFee,
                total: calculateShippingFeeandTotal().total
            }

            const response = await fetch(`${apiAddress}/order/create`, {
                method: "POST",
                body: JSON.stringify(orderData),
                headers: {
                    "authorization": localStorage.getItem("token"),
                    "Content-Type": "application/json"
                }
            })

            if (response.ok) {
                const responseData = await response.text()
                console.log("Order response:", responseData)

                // Parse response to get order ID if available
                let orderId = null
                try {
                    const parsedResponse = JSON.parse(responseData)
                    orderId = parsedResponse.orderId || parsedResponse.id
                } catch (e) {
                    // Response might be plain text
                    orderId = responseData
                }

                // Navigate to order confirmation page with order data
                navigate('/order-confirmation', {
                    state: {
                        orderData: {
                            products: orderData.products,
                            subtotal: orderData.subtotal,
                            shippingFee: orderData.shippingFee,
                            total: orderData.total,
                            orderId: orderId,
                            orderDate: new Date().toLocaleDateString()
                        }
                    }
                })
            } else {
                alert("Failed to create order. Please try again.")
            }
        } catch (error) {
            console.error("Error creating order:", error)
            alert("An error occurred while creating the order.")
        } finally {
            setIsProcessing(false)
        }
    }
    return <>
        <Table sx={{ marginLeft: "24px" }}>
            <TableHead>
                <TableRow>
                    <TableCell>
                        Product
                    </TableCell>
                    <TableCell>
                        Price
                    </TableCell>
                    <TableCell>
                        Quantity
                    </TableCell>
                    <TableCell>
                        Total
                    </TableCell>
                </TableRow>
            </TableHead>

            <TableBody>

                {productList.map((item) => {
                    return <TableRow>
                        <TableCell>
                            {item.name}
                        </TableCell>
                        <TableCell>
                            {item.price}
                        </TableCell>
                        <TableCell>
                            {item.quantity?item.quantity:1}
                        </TableCell>
                        <TableCell>
                            {item.price * (item.quantity?item.quantity:1)}
                        </TableCell>
                    </TableRow>
                })
                }

            </TableBody>
        </Table>
        <Box sx={{ display: "flex", flexDirection: "column", width: "30%", marginLeft: "24px", marginTop: "50px", gap: "16px" }}>

            <Typography variant="h4">
                Cart Totals
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="p">
                    sub total
                </Typography>
                <Typography variant="p">
                   {calculateSubTotal()}
                </Typography>

            </Box>

            <Divider />



            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="p">
                    Shipping Fee
                </Typography>
                <Typography variant="p">
                    {calculateShippingFeeandTotal().shippingFee}
                </Typography>


            </Box>
            <Divider />


            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="p">
                    Total
                </Typography>
                <Typography variant="p">
                    {calculateShippingFeeandTotal().total}
                </Typography>

                <Button
                    variant="contained"
                    sx={{ width: "100%", marginTop: "16px" }}
                    onClick={handleProceedToCheckout}
                >
                    Proceed to Checkout
                </Button>

            </Box>



        </Box>

        {/* Checkout Modal */}
        <Modal
            open={isCheckoutModalOpen}
            onClose={handleCloseModal}
            aria-labelledby="checkout-modal-title"
        >
            <Paper sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: { xs: "90%", sm: "600px" },
                maxHeight: "80vh",
                overflow: "auto",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "24px"
            }}>
                <Typography id="checkout-modal-title" variant="h5" sx={{ fontWeight: "bold" }}>
                    Checkout Summary
                </Typography>

                <Divider />

                {/* Product List */}
                <Box>
                    <Typography variant="h6" sx={{ marginBottom: "16px" }}>
                        Products
                    </Typography>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Product</TableCell>
                                <TableCell>Price</TableCell>
                                <TableCell>Quantity</TableCell>
                                <TableCell>Total</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {productList.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>${item.price}</TableCell>
                                    <TableCell>{item.quantity || 1}</TableCell>
                                    <TableCell>${item.price * (item.quantity || 1)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Box>

                <Divider />

                {/* Order Summary */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Typography>Subtotal:</Typography>
                        <Typography>${calculateSubTotal()}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Typography>Shipping Fee:</Typography>
                        <Typography>${calculateShippingFeeandTotal().shippingFee}</Typography>
                    </Box>
                    <Divider />
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>Total:</Typography>
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            ${calculateShippingFeeandTotal().total}
                        </Typography>
                    </Box>
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: "flex", gap: "16px", marginTop: "16px" }}>
                    <Button
                        variant="outlined"
                        onClick={handleCloseModal}
                        sx={{ flex: 1 }}
                        disabled={isProcessing}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handlePayNow}
                        sx={{ flex: 1 }}
                        disabled={isProcessing}
                    >
                        {isProcessing ? "Processing..." : "Pay Now"}
                    </Button>
                </Box>
            </Paper>
        </Modal>
    </>
}
export default Cart