import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { IPAddressService } from '../../services/ipaddress/ipaddress.service';
import { TableComponent } from '../../shared/table/table.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ipaddress',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TableComponent, CommonModule],
  templateUrl: './ipaddress.component.html',
  styleUrl: './ipaddress.component.scss'
})
export class IPAddressComponent {
  constructor(private ipaddressServices: IPAddressService,
    private toastr : ToastrService
  ){}
  
  tableData: any[]=[];
  selectIPAddress: any;

  tableColumns: {key: string , label: string} []=[
    {key: 'id', label: 'Sr.No'},
    {key: 'name',label: 'Name'},
    {key: 'ipTypeId',label: 'IPTypeId'},
    {key: 'ipPoolId',label: 'IPPoolId'},
    {key: 'macAddress',label: 'MacAddress'}
  ];

  ngOnInit() {
    this.getIPAddress();
  }

  getIPAddress(): void{
    this.ipaddressServices.ipAddressGet().subscribe({
      next: (data) => {
        this.tableData = data.model;
      },
      error: (error) => {
          this.toastr.error('error occured while fetching data', error);
      }
    })
  }

  viewIPAddress(row: any, id: number): void{
    this.ipaddressServices.viewIPAddressById(id).subscribe({
       next: (data) => {
        this.selectIPAddress = data;
       },
       error: (error) => {
        this.toastr.error('Error fetching processor details', 'error', error);
      }
    });
  }

  deleteIPAddress(id: number): void{
    this.ipaddressServices.deleteIPAddressById(id).subscribe({
      next: (success) => {
             this.toastr.success('Data Deleted Successfully', success);
             this.getIPAddress();
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', error);
      }
    });
  } 
}