import { Component, inject, input } from '@angular/core';
import { CartItem } from '../../../shared/models/cart.model';
import { CurrencyPipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { CartService } from '../../../core/services/cart.service';
import { BusyService } from '../../../core/services/busy.service';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [
    RouterLink,
    CurrencyPipe,
    MatIcon,
    MatButton
  ],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss'
})
export class CartItemComponent {
  item = input.required<CartItem>();
  cartService = inject(CartService);
  busyService = inject(BusyService);

  incrementQuantity() {
    this.cartService.addItemCart(this.item());
  }

  decrementQuantity() {
    this.cartService.removeItemFromCart(this.item().productId);
  }
  
  removeItemFromCart() {
    this.cartService.removeItemFromCart(this.item().productId, this.item().quantity);
  }

}
