import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../../shared/table/table.component';
import { RouterLink } from '@angular/router';
import { ServerTypeService } from '../../../services/server-type/server-type.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-server-type',
  standalone: true,
  imports: [RouterLink, CommonModule, TableComponent],
  templateUrl: './server-type.component.html',
  styleUrl: './server-type.component.scss'
})
export class ServerTypeComponent implements OnInit {

  constructor(private serverTypeService:ServerTypeService,
    private toastr: ToastrService
  ){}

  tableData: any[]= [];
  selectedServerType: any;

  tableColumns: { key: string, label: string }[] = [
     { key: 'id', label: 'Sr No' },
     { key: 'name', label: 'Name' },
     { key: 'isActive', label: 'Status' },
     { key: 'actions', label: 'Action' }  
  ];

  ngOnInit(): void {
    this.servertype();
  }

  servertype(): void{
    this.serverTypeService.getServerType().subscribe({
      next: (res) => {
          this.tableData = res.model;
      },
      error: (error) => {
        this.toastr.error('error occured while fetching data', error);
      }
    });
  }

  viewServerType(row: any, id: number): void{
    this.serverTypeService.viewServerTypeById(id).subscribe({
      next: (res) => {
        this.selectedServerType = res;
      },
      error: (error) => {
        this.toastr.error('error while fetching data', error);
      }
    });
  }

  deleteServerType(id: number): void{
    this.serverTypeService.deleteServerType(id).subscribe({
      next: (res) => {
        this.toastr.success('server type is deleted successfully', res);
        this.servertype();
      },
      error: (error) => {
        this.toastr.error('something went wrong', error);
      }
    });
  }
}
