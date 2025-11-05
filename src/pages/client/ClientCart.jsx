"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import PublicLayout from "../../components/layout/PublicLayout"
import { useCart } from "../../context/CartContext"
import { useAuth } from "../../context/AuthContext"
import { saleService } from "../../services/saleService"
import {
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Divider,
} from "@mui/material"
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingBag as ShoppingBagIcon,
} from "@mui/icons-material"

export default function ClientCart() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart()
  const [paymentMethod, setPaymentMethod] = useState("credit_card")
  const [alert, setAlert] = useState({ show: false, message: "", type: "success" })
  const [processing, setProcessing] = useState(false)

  const handleQuantityChange = (productId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change
    if (newQuantity > 0) {
      updateQuantity(productId, newQuantity)
    }
  }

  const handleCheckout = async () => {
    if (cart.length === 0) {
      showAlert("El carrito está vacío", "error")
      return
    }

    if (!user) {
      localStorage.setItem("returnUrl", "/cart")
      showAlert("Debes iniciar sesión para completar la compra", "warning")
      setTimeout(() => {
        navigate("/login")
      }, 1500)
      return
    }

    if (user.role !== "client") {
      showAlert(
        "Solo los clientes pueden realizar compras. Por favor, inicia sesión con una cuenta de cliente.",
        "error",
      )
      return
    }

    setProcessing(true)

    // Prepare sale data
    const saleData = {
      clientId: user.id,
      clientName: user.name,
      products: cart.map((item) => ({
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: getCartTotal(),
      paymentMethod,
    }

    const result = await saleService.create(saleData)

    if (result.success) {
      showAlert("Compra realizada con éxito", "success")
      clearCart()
      setTimeout(() => {
        navigate("/orders")
      }, 2000)
    } else {
      showAlert(result.error || "Error al procesar la compra", "error")
    }

    setProcessing(false)
  }

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type })
    setTimeout(() => setAlert({ show: false, message: "", type: "success" }), 3000)
  }

  if (cart.length === 0) {
    return (
      <PublicLayout>
        <div className="text-center py-16">
          <ShoppingBagIcon style={{ fontSize: 80 }} className="text-gray-400 mb-4" />
          <Typography variant="h5" className="mb-4">
            Tu carrito está vacío
          </Typography>
          <Button variant="contained" onClick={() => navigate("/")}>
            Ir a la Tienda
          </Button>
        </div>
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Mi Carrito</h1>

        {alert.show && (
          <Alert severity={alert.type} onClose={() => setAlert({ ...alert, show: false })}>
            {alert.message}
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow className="bg-gray-50">
                    <TableCell>Producto</TableCell>
                    <TableCell>Precio</TableCell>
                    <TableCell>Cantidad</TableCell>
                    <TableCell>Subtotal</TableCell>
                    <TableCell align="center">Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cart.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image || "/placeholder.svg?height=80&width=60&query=book"}
                            alt={item.name}
                            className="w-16 h-20 object-cover rounded"
                          />
                          <div>
                            <Typography variant="body1" className="font-semibold">
                              {item.name}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              {item.brand}
                            </Typography>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>${item.price.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                            disabled={item.quantity <= 1}
                          >
                            <RemoveIcon />
                          </IconButton>
                          <Typography className="w-8 text-center">{item.quantity}</Typography>
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                            disabled={item.quantity >= item.stock}
                          >
                            <AddIcon />
                          </IconButton>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold">${(item.price * item.quantity).toFixed(2)}</TableCell>
                      <TableCell align="center">
                        <IconButton color="error" onClick={() => removeFromCart(item.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>

          <div>
            <Card>
              <CardContent className="space-y-4">
                <Typography variant="h6" className="font-bold">
                  Resumen del Pedido
                </Typography>

                <Divider />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Typography>Subtotal:</Typography>
                    <Typography>${getCartTotal().toFixed(2)}</Typography>
                  </div>
                  <div className="flex justify-between">
                    <Typography>Envío:</Typography>
                    <Typography className="text-green-600">Gratis</Typography>
                  </div>
                  <Divider />
                  <div className="flex justify-between">
                    <Typography variant="h6" className="font-bold">
                      Total:
                    </Typography>
                    <Typography variant="h6" className="font-bold text-blue-600">
                      ${getCartTotal().toFixed(2)}
                    </Typography>
                  </div>
                </div>

                <FormControl fullWidth>
                  <InputLabel>Método de Pago</InputLabel>
                  <Select
                    value={paymentMethod}
                    label="Método de Pago"
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <MenuItem value="credit_card">Tarjeta de Crédito</MenuItem>
                    <MenuItem value="debit_card">Tarjeta de Débito</MenuItem>
                    <MenuItem value="cash">Efectivo</MenuItem>
                    <MenuItem value="transfer">Transferencia</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleCheckout}
                  disabled={processing}
                  startIcon={<ShoppingBagIcon />}
                >
                  {processing ? "Procesando..." : "Finalizar Compra"}
                </Button>

                <Button variant="outlined" fullWidth onClick={() => navigate("/")}>
                  Seguir Comprando
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
