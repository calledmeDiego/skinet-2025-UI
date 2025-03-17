import { computed, inject, Injectable, Signal, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Cart, CartItem } from '../../shared/models/cart.model';
import { Product } from '../../shared/models/product.model';
import { map } from 'rxjs';
import { DeliveryMethod } from '../../shared/models/delivery-method.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  baseUrl = environment.apiUrl;
  private http = inject(HttpClient);

  cart = signal<Cart | null>(null);

  itemCount = computed(() => {
    return this.cart()?.items.reduce((sum, item) => sum + item.quantity, 0);
  })

  selectedDelivery = signal<DeliveryMethod | null>(null);

  totals = computed(() => {
    const cart = this.cart();
    const delivery = this.selectedDelivery();
    if(!cart) return null;
    const subtotal = cart.items.reduce((sub, item) => sub + item.price*item.quantity, 0);
    const shipping = delivery ? delivery.price : 0;
    const discount = 0;

    return {
      subtotal,
      shipping,
      discount,
      total: subtotal + shipping - discount
    }
  })

  removeItemFromCart(productId: string, quantity = 1) {
    const cart = this.cart();
    if(!cart) return;
    const index = cart.items.findIndex(x => x.productId === productId);
    if (index != -1) {
      if (cart.items[index].quantity > quantity) {
        cart.items[index].quantity -= quantity;
      } else {
        cart.items.splice(index,1);
      }
      if (cart.items.length === 0) {
        this.deleteCart();
      } else {
        this.setCart(cart);
      }
    }
  }

  deleteCart() {
    this.http.delete(`${this.baseUrl}/cart?id=${this.cart()?.id}`).subscribe({
      next: () => {
        localStorage.removeItem('cart_id');
        this.cart.set(null);
      }
    })
  }

  getCart(id: string) {
    return this.http.get<Cart>(`${this.baseUrl}/cart?id=${id}`).pipe(
      map(cart => {
        this.cart.set(cart);
        return cart;
      })
    )
  }

  setCart(cart: Cart) {
    return this.http.post<Cart>(`${this.baseUrl}/cart`, cart).subscribe({
      next: cart => this.cart.set(cart)
    })
  }

  addItemCart(item: CartItem | Product, quantity: number = 1){
    const cart = this.cart() ?? this.createCart(); // Obtiene el carrito o crea uno nuevo si no existe
    if (this.isProduct(item)) {
      item = this.mapProductToCartItem(item); // Convierte el producto en un item del carrito
    }

    cart.items = this.addOrUpdateItem(cart.items, item, quantity); // Agrega o actualiza el item

    this.setCart(cart); // Guarda el carrito actualizado
  }

  private addOrUpdateItem(items: CartItem[], item: CartItem, quantity: number): CartItem[] {
    const index = items.findIndex(x => x.productId === item.productId);

    if (index === -1) {
      item.quantity = quantity;
      items.push(item);

    } else {
      items[index].quantity += quantity
    }

    return items;
  }

  mapProductToCartItem(item: Product): CartItem {
    return {
      productId: item.id,
      productName: item.name,
      brand: item.brand,
      pictureUrl: item.pictureUrl,
      price: item.price,
      quantity: 0,
      type: item.type
    }
  }

  private isProduct(item: CartItem | Product): item is Product {
    return (item as Product).id !== undefined;
  }

  private createCart(): Cart {
    const cart = new Cart();
    localStorage.setItem('cart_id', cart.id)
    return cart;
  }

}
