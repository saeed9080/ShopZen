import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { CartStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import { RegularTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Cart({
  cartItems = [],
  removeFromCart,
  updateQuantity,
  navigation,
}) {
  const { getResponsiveValue } = useResponsive();
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Helper Function: String/Number safe price parser
  const parsePrice = price => {
    if (typeof price === 'number') return price;
    if (typeof price === 'string') {
      const parsed = parseFloat(price.replace(/[^0-9.]/g, ''));
      return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
  };

  // Bill Calculation Logic
  const subtotal = cartItems.reduce(
    (acc, curr) => acc + parsePrice(curr.price) * (curr.quantity || 1),
    0,
  );
  const deliveryFee = subtotal > 0 ? 5 : 0; // Flat fee or logic based
  const discount = subtotal > 100 ? 10 : 0; // Example discount
  const total = subtotal > 0 ? subtotal + deliveryFee - discount : 0;

  const handleDeletePress = item => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const confirmDelete = () => {
    if (selectedItem) {
      removeFromCart(selectedItem.id);
    }
    setModalVisible(false);
    setSelectedItem(null);
  };

  const renderCartItem = ({ item }) => {
    const unitPrice = parsePrice(item.price);
    const itemTotalPrice = (unitPrice * item.quantity).toFixed(2);

    return (
      <View style={CartStyles.card}>
        <Image source={{ uri: item.image }} style={CartStyles.image} />
        <View style={CartStyles.details}>
          <Text style={CartStyles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={CartStyles.category}>{item.category}</Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={CartStyles.price}>${itemTotalPrice}</Text>
              <Text
                style={[
                  CartStyles.price,
                  {
                    textDecorationLine: 'line-through',
                    color: '#888',
                    marginLeft: 10,
                    fontSize: getResponsiveValue(RegularTextFontSize),
                  },
                ]}
              >
                {typeof item.oldPrice === 'number'
                  ? `$${item.oldPrice}`
                  : item.oldPrice}
              </Text>
            </View>

            <View style={CartStyles.quantityRow}>
              <TouchableOpacity
                onPress={() => updateQuantity(item.id, 'minus')}
                style={CartStyles.qtyBtn}
              >
                <Ionicons name="remove" size={18} color="black" />
              </TouchableOpacity>
              <Text style={CartStyles.qtyText}>{item.quantity}</Text>
              <TouchableOpacity
                onPress={() => updateQuantity(item.id, 'plus')}
                style={[CartStyles.qtyBtn, { backgroundColor: '#452CE8' }]}
              >
                <Ionicons name="add" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={CartStyles.deleteIconBtn}
          onPress={() => handleDeletePress(item)}
        >
          <Ionicons name="trash-outline" size={20} color="red" />
        </TouchableOpacity>
      </View>
    );
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={CartStyles.emptyContainer}>
        <Ionicons name="cart-outline" size={60} color="#452CE8" />
        <Text style={CartStyles.emptyTitle}>Your Cart is Empty</Text>
        <Text style={CartStyles.emptyText}>
          When you add products, they’ll appear here.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={CartStyles.container}>
      {/* Custom Header */}
      <View style={CartStyles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            CartStyles.headerTitle,
            {
              fontSize: getResponsiveValue(ButtonTextFontSize),
            },
          ]}
        >
          My Cart
        </Text>
        <TouchableOpacity
          style={CartStyles.notification}
          onPress={() => navigation?.navigate('Notifications')}
        >
          <Ionicons name="notifications-outline" size={25} color="#555" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={item => item.id}
        renderItem={renderCartItem}
        contentContainerStyle={{ padding: 20 }}
        ListFooterComponent={
          <View style={CartStyles.summaryContainer}>
            <View style={CartStyles.summaryRow}>
              <Text style={CartStyles.summaryLabel}>Subtotal</Text>
              <Text style={CartStyles.summaryValue}>
                ${subtotal.toFixed(2)}
              </Text>
            </View>
            <View style={CartStyles.summaryRow}>
              <Text style={CartStyles.summaryLabel}>Delivery Fee</Text>
              <Text style={CartStyles.summaryValue}>
                ${deliveryFee.toFixed(2)}
              </Text>
            </View>
            <View style={CartStyles.summaryRow}>
              <Text style={CartStyles.summaryLabel}>Discount</Text>
              <Text style={[CartStyles.summaryValue, { color: 'green' }]}>
                -${discount.toFixed(2)}
              </Text>
            </View>
            <View style={[CartStyles.summaryRow, CartStyles.totalBorder]}>
              <Text style={CartStyles.totalLabel}>Total</Text>
              <Text style={CartStyles.totalPrice}>${total.toFixed(2)}</Text>
            </View>
          </View>
        }
      />

      <View style={CartStyles.footer}>
        <TouchableOpacity style={CartStyles.checkoutBtn}>
          <Text style={CartStyles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>

      {/* Remove Modal with Item Details */}
      <Modal visible={isModalVisible} transparent animationType="fade">
        <View style={CartStyles.modalOverlay}>
          <View style={CartStyles.modalContent}>
            <Text style={CartStyles.modalTitle}>Remove from Cart?</Text>

            {selectedItem && (
              <View style={CartStyles.modalItemPreview}>
                <Image
                  source={{ uri: selectedItem.image }}
                  style={CartStyles.modalImage}
                />
                <Text style={CartStyles.modalItemName} numberOfLines={1}>
                  {selectedItem.name}
                </Text>
              </View>
            )}

            <Text style={CartStyles.modalSubTitle}>
              Are you sure you want to remove this item?
            </Text>

            <View style={CartStyles.modalBtnRow}>
              <TouchableOpacity
                style={CartStyles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={CartStyles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={CartStyles.confirmBtn}
                onPress={confirmDelete}
              >
                <Text style={CartStyles.confirmBtnText}>Yes, Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
