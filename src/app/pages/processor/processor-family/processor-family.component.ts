import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ProcessorFamilyService } from '../../../services/processorFamily/processor-family.service';
import { ToastrService } from 'ngx-toastr';
import { TableComponent } from '../../../shared/table/table.component';

@Component({
  selector: 'app-processor-family',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, TableComponent],
  templateUrl: './processor-family.component.html',
  styleUrl: './processor-family.component.scss'
})
export class ProcessorFamilyComponent implements OnInit {

  tableData: any[] = [];
  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'name', label: 'Name' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
  ];

  selectedProcessorFamily : any;

    constructor(private _processorFamilyServices: ProcessorFamilyService, 
                private toastr: ToastrService) {}

    ngOnInit(): void {
      this.getProcessorFamilies();
    }

    getProcessorFamilies(): void {
      this._processorFamilyServices.getProcessorFamily().subscribe(response => {
        this.tableData = response.model;
      });
    }    

    viewProcessorFamily(row: any, id:number): void{
      this._processorFamilyServices.getProcessorFamilyById(id).subscribe({
        next: (response) => {
          this.selectedProcessorFamily = response;
        },
        error: (error) => {
          this.toastr.error('error fetching processor family details', 'Error', error);
        }
      });
    }

    deleteProcessorFamily(id: number): void {
      this._processorFamilyServices.deleteProcessorFamily(id).subscribe({
        next: (response) => {
          this.toastr.success('Data Deleted Successfully.', 'Success', response);
          this.getProcessorFamilies();
        },
        error: (error) => {
          this.toastr.error('Error occurred while deleting processor family.', 'Error', error);
        }
      });
    }
}
