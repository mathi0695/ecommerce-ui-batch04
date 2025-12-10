import { Box, Button, Card, CardContent, Divider, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material"
import { useLocation, useNavigate } from "react-router-dom"
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'

function OrderConfirmation() {
    const location = useLocation()
    const navigate = useNavigate()
    const orderData = location.state?.orderData

    // If no order data, redirect to home
    if (!orderData) {
        navigate('/home')
        return null
    }

    const { products, subtotal, shippingFee, total, orderId, orderDate } = orderData

    return (
        <Box sx={{ 
            maxWidth: "900px", 
            margin: "0 auto", 
            padding: "40px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "32px"
        }}>
            {/* Success Header */}
            <Paper sx={{ 
                padding: "40px", 
                textAlign: "center",
                backgroundColor: "#f0f9ff",
                border: "2px solid #4caf50"
            }}>
                <CheckCircleOutlineIcon sx={{ 
                    fontSize: 80, 
                    color: "#4caf50",
                    marginBottom: "16px"
                }} />
                <Typography variant="h4" sx={{ fontWeight: "bold", marginBottom: "8px" }}>
                    Order Placed Successfully!
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Thank you for your purchase. Your order has been confirmed.
                </Typography>
            </Paper>

            {/* Order Details */}
            <Card>
                <CardContent sx={{ padding: "32px" }}>
                    <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: "24px" }}>
                        Order Details
                    </Typography>
                    
                    <Box sx={{ display: "flex", gap: "32px", marginBottom: "24px", flexWrap: "wrap" }}>
                        {orderId && (
                            <Box>
                                <Typography variant="body2" color="text.secondary">
                                    Order ID
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                                    {orderId}
                                </Typography>
                            </Box>
                        )}
                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Order Date
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                                {orderDate || new Date().toLocaleDateString()}
                            </Typography>
                        </Box>
                        <Box>
                            <Typography variant="body2" color="text.secondary">
                                Total Amount
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                                ${total}
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ marginY: "24px" }} />

                    {/* Products Table */}
                    <Typography variant="h6" sx={{ marginBottom: "16px" }}>
                        Items Ordered
                    </Typography>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>Product</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Price</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Quantity</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Total</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {products.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell>${item.price}</TableCell>
                                    <TableCell>{item.quantity}</TableCell>
                                    <TableCell>${item.price * item.quantity}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Divider sx={{ marginY: "24px" }} />

                    {/* Order Summary */}
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "400px", marginLeft: "auto" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography>Subtotal:</Typography>
                            <Typography>${subtotal}</Typography>
                        </Box>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography>Shipping Fee:</Typography>
                            <Typography>${shippingFee}</Typography>
                        </Box>
                        <Divider />
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography variant="h6" sx={{ fontWeight: "bold" }}>Total:</Typography>
                            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                ${total}
                            </Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            {/* Action Buttons */}
            <Box sx={{ display: "flex", gap: "16px", justifyContent: "center" }}>
                <Button 
                    variant="outlined" 
                    size="large"
                    onClick={() => navigate('/home')}
                >
                    Continue Shopping
                </Button>
                <Button 
                    variant="contained" 
                    size="large"
                    onClick={() => navigate('/orders')}
                >
                    View My Orders
                </Button>
            </Box>
        </Box>
    )
}

export default OrderConfirmation

