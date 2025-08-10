import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ManufacturerService } from '../../services/manufacturer/manufacturer.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component';

@Component({
  selector: 'app-manufacturer',
  standalone: true,
  imports: [RouterLink, CommonModule, TableComponent],
  templateUrl: './manufacturer.component.html',
  styleUrl: './manufacturer.component.scss'
})
export class ManufacturerComponent implements OnInit {

  constructor(private manufacturerServices: ManufacturerService, 
    private toastr: ToastrService
  ) {}

  tableData: any[] = [];
  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
  ];
  selectedManufacturer: any = '';

  ngOnInit(): void {
    this.getManufacturers();
  }  

  getManufacturers(): void {
    this.manufacturerServices.getManufacturer().subscribe({
      next: (success) => {
        this.tableData = success.model;
      },
      error: (error) => {
        this.toastr.error('error occcure fetching while data', 'Error', error);
      }
    });
  }

  viewManufacturer(row: any, id: number): void {
    this.manufacturerServices.getManufacturerById(id).subscribe({
      next: (success) => {
        this.selectedManufacturer = success;
      },
      error: (error) => {
        this.toastr.error('error occured getting while data', 'Error', error);
      }
    });
  }

  deleteManufacturer(id: number): void {
   this.manufacturerServices.deleteManufacturer(id).subscribe({
    next: (success) => {
      this.toastr.success('Manufacturer data deleted successfully', 'Success', success);
      this.getManufacturers();
    },
    error: (error) => {
      this.toastr.error('eror occured deleted while data', 'Error', error);
    }
   });
  }
}
