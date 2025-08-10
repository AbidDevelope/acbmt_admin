import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TableComponent } from '../../shared/table/table.component';

@Component({
  selector: 'app-ram',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TableComponent],
  templateUrl: './ram.component.html',
  styleUrl: './ram.component.scss'
})
export class RamComponent {
   tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'type', label: 'Type' },
    { key: 'size', label: 'Size' },
    { key: 'manufacturerId', label: 'Manufacturer ID' },
    { key: 'frequency', label: 'Frequency' },
    { key: 'serial', label: 'Serial' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
   ];
}
