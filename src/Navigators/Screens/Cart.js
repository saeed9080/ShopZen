import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { CartStyles, WishlistStyles } from '../../utils/Style';
import useResponsive from '../../hooks/useResponsive';
import { RegularTextFontSize, ButtonTextFontSize } from '../../utils/Fontsize';

export default function Cart({
  cartItems,
  removeFromCart,
  updateQuantity,
  navigation,
}) {
  const { isSmall } = useResponsive();
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Bill Calculation Logic
  const subtotal = cartItems.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0,
  );
  const deliveryFee = subtotal > 0 ? 5 : 0; // Flat fee or logic based
  const discount = subtotal > 100 ? 10 : 0; // Example discount
  const total = subtotal + deliveryFee - discount;

  const handleDeletePress = item => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const confirmDelete = () => {
    removeFromCart(selectedItem.id);
    setModalVisible(false);
    setSelectedItem(null);
  };

  const renderCartItem = ({ item }) => (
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
            <Text style={CartStyles.price}>${item.price * item.quantity}</Text>
            <Text
              style={[
                CartStyles.price,
                {
                  textDecorationLine: 'line-through',
                  color: '#888',
                  marginLeft: 10,
                  fontSize: isSmall
                    ? RegularTextFontSize.small
                    : RegularTextFontSize.medium,
                },
              ]}
            >
              ${item.oldPrice}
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
      <View style={WishlistStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text
          style={[
            WishlistStyles.headerTitle,
            {
              fontSize: isSmall
                ? ButtonTextFontSize.medium
                : ButtonTextFontSize.large,
            },
          ]}
        >
          My Cart
        </Text>
        <TouchableOpacity
          style={WishlistStyles.notification}
          onPress={() => navigation.navigate('Notifications')}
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
          <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <Text style={styles.summaryValue}>${deliveryFee}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount</Text>
              <Text style={[styles.summaryValue, { color: 'green' }]}>
                -${discount}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalBorder]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total}</Text>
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
              <View style={styles.modalItemPreview}>
                <Image
                  source={{ uri: selectedItem.image }}
                  style={styles.modalImage}
                />
                <Text style={styles.modalItemName} numberOfLines={1}>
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

const styles = StyleSheet.create({
  summaryContainer: {
    marginTop: 10,
    padding: 15,
    backgroundColor: '#F9F9F9',
    borderRadius: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: { color: '#666', fontSize: 14 },
  summaryValue: { fontWeight: '600', color: '#333' },
  totalBorder: {
    borderTopWidth: 1,
    borderColor: '#EEE',
    paddingTop: 10,
    marginTop: 5,
  },
  totalLabel: { fontSize: 16, fontWeight: '700' },
  totalValue: { fontSize: 18, fontWeight: '800', color: '#452CE8' },
  modalItemPreview: {
    alignItems: 'center',
    marginVertical: 15,
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 12,
    width: '100%',
  },
  modalImage: { width: 60, height: 60, borderRadius: 8, marginBottom: 5 },
  modalItemName: { fontWeight: '600', color: '#333' },
});
