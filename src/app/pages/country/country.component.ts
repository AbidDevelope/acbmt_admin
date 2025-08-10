import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TableComponent } from '../../shared/table/table.component';
import { CountryService } from '../../services/country/country.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TableComponent],
  templateUrl: './country.component.html',
  styleUrl: './country.component.scss'
})
export class CountryComponent implements OnInit {

  tableData: any[] = [];

  constructor(private __countryServices: CountryService, private toastr: ToastrService) {}

  ngOnInit(): void{
    this.getCountry();
  }

   tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'countryCode', label: 'Country Code' },
    { key: 'isoCode', label: 'ISO Code' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
   ];

   getCountry(): void{
    this.__countryServices.getCountry().subscribe({
      next: (success) => {
          this.tableData = success.model;
      },
      error: (error) =>{
        this.toastr.error('error occured while fetching data', 'Error', error);
      }
    });
   }

   deleteCountry(id: number): void{
     this.__countryServices.deleteCountry(id).subscribe({
      next: (success) => {
        this.toastr.success('Country has been deleted successfully.', 'Success', success);
      },
      error: (error) => {
        this.toastr.error('error occured deleted while data', 'Error', error);
      }
     });
   }
}
