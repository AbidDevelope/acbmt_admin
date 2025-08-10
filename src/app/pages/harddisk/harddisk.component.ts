import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TableComponent } from '../../shared/table/table.component';

@Component({
  selector: 'app-harddisk',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TableComponent],
  templateUrl: './harddisk.component.html',
  styleUrl: './harddisk.component.scss'
})
export class HarddiskComponent {

   tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
   ];
}
