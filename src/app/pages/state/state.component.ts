import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TableComponent } from '../../shared/table/table.component';
import { StateService } from '../../services/state/state.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-state',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TableComponent],
  templateUrl: './state.component.html',
  styleUrl: './state.component.scss'
})
export class StateComponent implements OnInit {

   tableData: any[] = [];

   tableColumns: { key: string, label: string } [] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'countryId', label: 'Country ID' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
   ];

   ngOnInit(): void {
     this.getState();
   }

   constructor(private __stateServices: StateService,
               private toastr: ToastrService
   ) {}

   getState(): void{
      this.__stateServices.getState().subscribe({
        next: (success) => {
          this.tableData = success.model;
        },
        error: (error) => {
          this.toastr.error('error occured while fetching data', 'Error', error);
        }
      });
   }

   deleteState(id: number): void{
    this.__stateServices.deleteState(id).subscribe({
      next: (success) => {
        this.toastr.success('State Deleted Successfully.', 'Success', success);
      }, 
      error: (error) => {
        this.toastr.error('error occured while deleted data', 'Error', error);
      }
    });
   }
}
