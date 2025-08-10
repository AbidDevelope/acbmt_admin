import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { VirtualCloudTemplatesService } from '../../services/virtualCloudTemplates/virtual-cloud-templates.service';
import { ToastrService } from 'ngx-toastr';
import { TableComponent } from '../../shared/table/table.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-virtual-cloud-templates',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TableComponent, CommonModule],
  templateUrl: './virtual-cloud-templates.component.html',
  styleUrl: './virtual-cloud-templates.component.scss'
})
export class VirtualCloudTemplatesComponent implements OnInit {

  constructor(private virtualCloudTemplatesService: VirtualCloudTemplatesService,
    private toastr: ToastrService
  ){}

  tableData: any[]=[];
  selectVirtualCloudTemplates: any;

  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'ram', label: 'Ram' },
    { key: 'cpu', label: 'cpu' },
    { key: 'storage', label: 'Storage' }
   ];

  ngOnInit() {
    this.getVirtualCloudTemplates();
  }

  getVirtualCloudTemplates(): void{
    this.virtualCloudTemplatesService.virtualCloudTemplatesGet().subscribe({
      next: (data) => {
        this.tableData = data.model;
      },
      error: (error) => {
          this.toastr.error('error occurred while fetching data', error);
      }
    })
  }

  viewVirtualCloudTemplates(row: any, id: number): void{
    this.virtualCloudTemplatesService.viewVirtualCloudTemplatesById(id).subscribe({
       next: (data) => {
        this.selectVirtualCloudTemplates = data;
       },
       error: (error) => {
        this.toastr.error('Error fetching templates details', 'error', error);
      }
    });
  }

  deleteVirtualCloudTemplates(id: number): void{
    this.virtualCloudTemplatesService.deleteVirtualCloudTemplatesById(id).subscribe({
      next: (success) => {
             this.toastr.success('Data Deleted Successfully', success);
             this.getVirtualCloudTemplates();
      },
      error: (error) => {
        this.toastr.error('error occurred while deleting data', error);
      }
    });
  }
}
