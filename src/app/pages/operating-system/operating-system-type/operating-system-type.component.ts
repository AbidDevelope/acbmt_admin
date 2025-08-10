import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { OperatingSystemTypeService } from '../../../services/operatingSystemType/operating-system-type.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../../shared/table/table.component';

@Component({
  selector: 'app-operating-system-type',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, TableComponent],
  templateUrl: './operating-system-type.component.html',
  styleUrl: './operating-system-type.component.scss'
})
export class OperatingSystemTypeComponent implements OnInit {

  constructor(private _operatingSystemTypeServices: OperatingSystemTypeService,
    private toastr: ToastrService
  ) { };

  tableData: any[] = [];
  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
  ];

  selectedOperatingSytemTypeId: any;

  ngOnInit(): void {
    this.getOperatingSystemTypes();
  }

  getOperatingSystemTypes(): void{
    this._operatingSystemTypeServices.getOperatingSystemType().subscribe({
      next: (success) => {
        this.tableData = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured while getting data', 'Error', error);
      }
    });
  }

  viewOperatingSystemType(row: any, id: number): void{
   this._operatingSystemTypeServices.getOperatingSystemByTypeId(id).subscribe({
    next: (data) => {
      this.selectedOperatingSytemTypeId = data;
    },
    error: (error) => {
      this.toastr.error('error occured while fetching data', 'Error', error);
    }
   });
  }

  deleteOperatingSystem(id: number): void{
    this._operatingSystemTypeServices.deleteOperatingSystem(id).subscribe({
      next: (success) => {
        this.toastr.success('Data Deleted Successfully', 'Success', success);
        this.getOperatingSystemTypes();
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', 'Error', error);
      }
    });
  }
}
