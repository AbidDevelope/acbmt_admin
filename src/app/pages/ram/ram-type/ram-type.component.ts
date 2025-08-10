import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { RamTypeService } from '../../../services/ramType/ram-type.service';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../../shared/table/table.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-ram-type',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, TableComponent],
  templateUrl: './ram-type.component.html',
  styleUrl: './ram-type.component.scss'
})
export class RamTypeComponent implements OnInit {

  constructor(private _ramTypesServices : RamTypeService,
    private toastr: ToastrService
  ) {}

  tableData: any[] = [];
  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
  ];
  selectedRamType: any;

  ngOnInit(): void {
    this.getRamTypes();
  }

  getRamTypes(): void {
    this._ramTypesServices.getRamType().subscribe({
     next: (response) => {
       this.tableData = response.model;
     },
     error: (error) => {
      this.toastr.error('error listing ram type details', 'Error', error);
     }
    });
  }

  viewRamType(row: any, id: number): void {
    this._ramTypesServices.getRamTypeById(id).subscribe({
      next: (response) => {
        this.selectedRamType = response;
      },
      error: (error) => {
        this.toastr.error('error fetching ram type details', 'Error', error);
      }
    });
  }

  deleteRamType(id: number): void {
    this._ramTypesServices.deleteRamType(id).subscribe({
      next: (response) => {
        this.toastr.success('Ram type Deleted Successfully.', 'Success', response);
        this.getRamTypes();
      },
      error: (error) => {
        this.toastr.error('Error occurred while deleting ram type.', 'Error', error);
      }
    });
  }
}
