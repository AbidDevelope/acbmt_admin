import { Component, OnInit } from '@angular/core';
import { TableComponent } from '../../shared/table/table.component';
import { RouterLink } from '@angular/router';
import { DataCenterLocationService } from '../../services/data-center-location/data-center-location.service';
import { ToastrService } from 'ngx-toastr';
import { subscribe } from 'diagnostics_channel';

@Component({
  selector: 'app-data-center-location',
  standalone: true,
  imports: [RouterLink, TableComponent],
  templateUrl: './data-center-location.component.html',
  styleUrl: './data-center-location.component.scss'
})
export class DataCenterLocationComponent implements OnInit  {
 tableData: any[] = [];

 constructor(private dataCenterLocationService: DataCenterLocationService,
            private toastr: ToastrService 
 ) {}

 ngOnInit(): void{
  this.getDataCenterLocation();
 }

 tableColumns: { key: string, label: string }[] = [
   { key: 'id', label: 'Sr. No' },
   { key: 'countryId', label: 'Country Id' },
   { key: 'stateId', label: 'State Id' },
   { key: 'city', label: 'City' },
   { key: 'isActive', label: 'Status' },
   { key: 'actions', label: 'Action' }
 ]

 getDataCenterLocation(): void{
   this.dataCenterLocationService.getDataCenterLocation().subscribe({
      next: (success) => {
        this.tableData = success.model; 
      },
      error: (err) => {
        this.toastr.error('error occured while fetching data', err);
      }
   });
 }

 delete(id: number): void{
  this.dataCenterLocationService.deleteDataCenterLocation(id).subscribe({
    next: (res) => {
      this.toastr.success('Data Deleted Successfully', res);
      this.getDataCenterLocation();
    },
    error: (err) => {
      this.toastr.error('error occured while deleting data', err);
    }
  });
 }
}
