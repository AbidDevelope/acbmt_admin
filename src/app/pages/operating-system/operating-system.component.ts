import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { OperatingSystemService } from '../../services/operatingSystem/operating-system.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component';

@Component({
  selector: 'app-operating-system',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, TableComponent],
  templateUrl: './operating-system.component.html',
  styleUrl: './operating-system.component.scss'
})
export class OperatingSystemComponent implements OnInit {
 
  constructor(private _operatingSystemServices: OperatingSystemService,
    private toastr: ToastrService
  ) {}

  tableData: any[] = [];
  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'typeId', label: 'Type' },
    { key: 'version', label: 'Version' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
  ];

  selectedOperatingSystem: any = '';

  ngOnInit(): void {
    this.getOperatingSystem();
  }

  getOperatingSystem(): void{
    this._operatingSystemServices.getOperatingSystem().subscribe({
      next: (success) => {
        this.tableData = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
  }

  viewOperatingSystem(row: any,id: number): void{
    this._operatingSystemServices.getOperatingSystemById(id).subscribe({
      next: (success) => {
        this.selectedOperatingSystem = success;
      },
      error: (error) => {
        this.toastr.error('error occured fething while data', 'Error', error);
      }
    });
  }

  deleteOperatingSystem(id: number): void {
    this._operatingSystemServices.deleteOperatingSystem(id).subscribe({
      next: (success) => {
        this.toastr.success('Data Deleted Successfully.', 'Success', success);
        this.getOperatingSystem();
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', 'Error', error);
      }
    });
  }
}
