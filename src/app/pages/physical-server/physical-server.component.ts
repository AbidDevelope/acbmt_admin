import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PhysicalServerService } from '../../services/physicalServer/physical-server.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component';

@Component({
  selector: 'app-physical-server',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, TableComponent],
  templateUrl: './physical-server.component.html',
  styleUrl: './physical-server.component.scss'
})
export class PhysicalServerComponent implements OnInit {

  constructor(private _physicalServerServices: PhysicalServerService,
    private toastr: ToastrService) {}

  tableData: any[] = [];
  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'ramId', label: 'Ram ID' },
    { key: 'hardDiskId', label: 'Hard Disk ID' },
    { key: 'processorId', label: 'Processor ID' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action'}
  ];
  selectedPhysicalServer: any = '';

  ngOnInit(): void {
    this.getPhysicalServers();
  }

  getPhysicalServers(): void{
    this._physicalServerServices.getPhysicalServer().subscribe({
      next: (success) => {
        this.tableData = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured fetching while data', 'Error', error);
      }
    });
  }

  viewPhysicalServer(row: any, id: number): void {
    this._physicalServerServices.getPhysicalServerById(id).subscribe({
      next: (data) => {
        this.selectedPhysicalServer = data;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
  }

  deletePhysicalServer(id:number): void {
    this._physicalServerServices.deletePhysicalServers(id).subscribe({
      next: (success) => {
        this.toastr.success('Physical Server data deleted successfully.', 'Success', success);
      },
      error: (error) => {
        this.toastr.error('error occured deleted while data', 'Error', error);
      }
    });
  }
}
