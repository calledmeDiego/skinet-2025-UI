import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SnackbarService } from '../services/snackbar.service';
import { CartService } from '../services/cart.service';
import { map, Observable, of } from 'rxjs';

export const itemCartGuard: CanActivateFn = (route, state) => {
  const snackbarService = inject(SnackbarService);
  const cartService = inject(CartService);
  const router = inject(Router);

  if (!cartService.cart() || cartService.cart()?.items.length === 0) {
    snackbarService.error('Your cart is empty');
    router.navigate(['/cart'], { queryParams: { returnUrl: state.url } })
    return false;

  }

  return true;
};
