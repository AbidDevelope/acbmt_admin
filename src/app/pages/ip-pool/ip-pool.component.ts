import { Component, OnInit } from '@angular/core';
import { TableComponent } from '../../shared/table/table.component';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IpPoolService } from '../../services/ipPool/ip-pool.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-ip-pool',
  standalone: true,
  imports: [TableComponent, CommonModule, RouterLink],
  templateUrl: './ip-pool.component.html',
  styleUrl: './ip-pool.component.scss'
})
export class IpPoolComponent implements OnInit {
  constructor(private ipPoolService: IpPoolService,
              private toastr: ToastrService
  ){}
  tableData: any[] = [];
  selectedData: any;


  tableColumns: { key: string, label: string }[] = [
      { key: 'id', label: 'Sr.No' },
      { key: 'ipPoolName', label: 'IP Pool Name' },
      { key: 'netMask', label: 'Net Mask' },
      { key: 'isActive', label: 'Status' },
      { key: 'actions', label: 'Action' }
  ]

  ngOnInit(): void {
    this.ipPoolGet();
  }
   
  ipPoolGet(): void {
    this.ipPoolService.getIpPool().subscribe({
      next: (res) => {
         this.tableData = res.model;
      },
      error: (error) => {
           this.toastr.error('error occured while fetching data', error);
      }
    });
  }

  viewIpPoolData(row: any, id: number): void{
   this.ipPoolService.viewIpPoolById(id).subscribe({
    next: (res) => {
        this.selectedData = res;
    }, 
    error: (error) => {
      this.toastr.error('error occured while fetching data', error);
    }
   });
  }

  deleteIpPool(id: number): void{
     this.ipPoolService.deleteIpPool(id).subscribe({
      next: (res) => {
          this.toastr.success('Data deleted successfully.', res);
          this.ipPoolGet();
      },
      error: (error) => {
        this.toastr.error('error occured while deleted data', error);
      }
     });
  }

}
