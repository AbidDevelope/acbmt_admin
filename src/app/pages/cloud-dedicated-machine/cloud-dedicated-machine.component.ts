import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CloudDedicatedMachineService } from '../../services/cloudDedicatedMachine/cloud-dedicated-machine.service';
import { ToastrService } from 'ngx-toastr';
import { TableComponent } from '../../shared/table/table.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cloud-dedicated-machine',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TableComponent, CommonModule],
  templateUrl: './cloud-dedicated-machine.component.html',
  styleUrl: './cloud-dedicated-machine.component.scss'
})
export class CloudDedicatedMachineComponent implements OnInit {

  constructor(private cloudDedicatedMachineServices: CloudDedicatedMachineService,
    private toastr: ToastrService
  ){}

  tableData: any[]=[];
  selectCloudDedicatedMachine: any;

  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'adminApiKey', label: 'AdminApiKey' },
    { key: 'adminApiPass', label: 'AdminApiPass' },
    { key: 'ipAddress', label: 'IPAddress' },
    { key: 'actions', label: 'Action' }
   ];

  ngOnInit() {
    this.getCloudDedicatedMachine();
  }

  getCloudDedicatedMachine(): void{
    this.cloudDedicatedMachineServices.cloudDedicatedMachineGet().subscribe({
      next: (data) => {
        this.tableData = data.model;
      },
      error: (error) => {
          this.toastr.error('error occured while fetching data', error);
      }
    })
  }

  viewCloudDedicatedMachine(row: any, id: number): void{
    this.cloudDedicatedMachineServices.viewCloudDedicatedMachineById(id).subscribe({
       next: (data) => {
        this.selectCloudDedicatedMachine = data;
       },
       error: (error) => {
        this.toastr.error('Error fetching processor details', 'error', error);
      }
    });
  }

  deleteCloudDedicatedMachine(id: number): void{
    this.cloudDedicatedMachineServices.deleteCloudDedicatedMachineById(id).subscribe({
      next: (success) => {
             this.toastr.success('Data Deleted Successfully', success);
             this.getCloudDedicatedMachine();
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', error);
      }
    });
  }
}
