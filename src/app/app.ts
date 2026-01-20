import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  cashSale = 0;
  creditSale = 0;
  thisMonthRevenue = 26715;
  outstanding = 9972;
  customers = 8;

  quickActions = [
    { name: 'Create Bill', icon: 'receipt' },
    { name: 'Sales Return', icon: 'autorenew' },
    { name: 'Payments', icon: 'account_balance_wallet' },
    { name: 'Expenses', icon: 'folder' },
    { name: 'Expenses', icon: 'folder' }
  ];
}
