import { Box, Card, CardContent, CircularProgress, Divider, Table, TableBody, TableCell, TableHead, TableRow, Typography, Chip, Accordion, AccordionSummary, AccordionDetails } from "@mui/material"
import { useEffect, useState } from "react"
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'

function Orders() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchOrders()
    }, [])

    async function fetchOrders() {
        try {
            setLoading(true)
            const apiAddress = import.meta.env.VITE_API_URL
            const username = localStorage.getItem("username")
            const token = localStorage.getItem("token")

            if (!username) {
                setError("Username not found. Please login again.")
                setLoading(false)
                return
            }

            const response = await fetch(`${apiAddress}/order/getorders/${username}`, {
                method: "GET",
                headers: {
                    "authorization": token,
                    "Content-Type": "application/json"
                }
            })

            if (response.ok) {
                const data = await response.json()
                setOrders(data)
            } else {
                setError("Failed to fetch orders")
            }
        } catch (err) {
            console.error("Error fetching orders:", err)
            setError("An error occurred while fetching orders")
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
                <CircularProgress />
            </Box>
        )
    }

    if (error) {
        return (
            <Box sx={{ maxWidth: "900px", margin: "40px auto", padding: "24px" }}>
                <Typography variant="h6" color="error">
                    {error}
                </Typography>
            </Box>
        )
    }

    if (orders.length === 0) {
        return (
            <Box sx={{ 
                maxWidth: "900px", 
                margin: "40px auto", 
                padding: "40px 24px",
                textAlign: "center"
            }}>
                <ShoppingBagIcon sx={{ fontSize: 80, color: "#ccc", marginBottom: "16px" }} />
                <Typography variant="h5" sx={{ marginBottom: "8px" }}>
                    No Orders Yet
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    You haven't placed any orders yet. Start shopping to see your orders here!
                </Typography>
            </Box>
        )
    }

    return (
        <Box sx={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", marginBottom: "32px" }}>
                My Orders
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {orders.map((order, index) => (
                    <Card key={index} sx={{ boxShadow: 3 }}>
                        <CardContent sx={{ padding: "24px" }}>
                            {/* Order Header */}
                            <Box sx={{ 
                                display: "flex", 
                                justifyContent: "space-between", 
                                alignItems: "center",
                                marginBottom: "16px",
                                flexWrap: "wrap",
                                gap: "16px"
                            }}>
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Order ID
                                    </Typography>
                                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                        {order.id || order.orderId || `#${index + 1}`}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Order Date
                                    </Typography>
                                    <Typography variant="body1">
                                        {order.orderDate || order.createdAt || new Date(order.created_at).toLocaleDateString() || 'N/A'}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Status
                                    </Typography>
                                    <Chip 
                                        label={order.status || "Pending"} 
                                        color={order.status === "Delivered" ? "success" : "primary"}
                                        size="small"
                                    />
                                </Box>
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Total Amount
                                    </Typography>
                                    <Typography variant="h6" sx={{ fontWeight: "bold", color: "#4caf50" }}>
                                        ${order.total || order.totalAmount || 0}
                                    </Typography>
                                </Box>
                            </Box>

                            <Divider sx={{ marginY: "16px" }} />

                            {/* Order Items */}
                            <Accordion defaultExpanded={index === 0}>
                                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                                        Order Items ({order.products?.length || order.items?.length || 0})
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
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
                                            {(order.products || order.items || []).map((item, itemIndex) => (
                                                <TableRow key={itemIndex}>
                                                    <TableCell>{item.name || item.productName}</TableCell>
                                                    <TableCell>${item.price}</TableCell>
                                                    <TableCell>{item.quantity}</TableCell>
                                                    <TableCell>${(item.price * item.quantity).toFixed(2)}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>

                                    {/* Order Summary */}
                                    <Box sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "8px",
                                        maxWidth: "300px",
                                        marginLeft: "auto",
                                        marginTop: "16px",
                                        padding: "16px",
                                        backgroundColor: "#f5f5f5",
                                        borderRadius: "8px"
                                    }}>
                                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                                            <Typography variant="body2">Subtotal:</Typography>
                                            <Typography variant="body2">${order.subtotal || 0}</Typography>
                                        </Box>
                                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                                            <Typography variant="body2">Shipping Fee:</Typography>
                                            <Typography variant="body2">${order.shippingFee || 0}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                                            <Typography variant="body1" sx={{ fontWeight: "bold" }}>Total:</Typography>
                                            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                                                ${order.total || order.totalAmount || 0}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </AccordionDetails>
                            </Accordion>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    )
}

export default Orders

