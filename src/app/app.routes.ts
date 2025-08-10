import { Routes, CanActivateFn } from '@angular/router';
import { AdminlayoutComponent } from './layout/adminlayout/adminlayout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProcessorComponent } from './pages/processor/processor.component';
import { ProcessorAddComponent } from './pages/processor/processor-add/processor-add.component';
import { HarddiskAddComponent } from './pages/harddisk/harddisk-add/harddisk-add.component';
import { HarddiskComponent } from './pages/harddisk/harddisk.component';
import { RamComponent } from './pages/ram/ram.component';
import { RamAddComponent } from './pages/ram/ram-add/ram-add.component';
import { RamTypeComponent } from './pages/ram/ram-type/ram-type.component';
import { RamTypeAddComponent } from './pages/ram/ram-type-add/ram-type-add.component';
import { ProcessorFamilyComponent } from './pages/processor/processor-family/processor-family.component';
import { ProcessorFamilyAddComponent } from './pages/processor/processor-family-add/processor-family-add.component';
import { CountryComponent } from './pages/country/country.component';
import { CountryAddComponent } from './pages/country/country-add/country-add.component';
import { HarddiskTypeComponent } from './pages/harddisk/harddisk-type/harddisk-type.component';
import { HarddiskTypeAddComponent } from './pages/harddisk/harddisk-type-add/harddisk-type-add.component';
import { OperatingSystemComponent } from './pages/operating-system/operating-system.component';
import { OperatingSystemAddComponent } from './pages/operating-system/operating-system-add/operating-system-add.component';
import { OperatingSystemTypeComponent } from './pages/operating-system/operating-system-type/operating-system-type.component';
import { OperatingSystemTypeAddComponent } from './pages/operating-system/operating-system-type-add/operating-system-type-add.component';
import { StateComponent } from './pages/state/state.component';
import { StateAddComponent } from './pages/state/state-add/state-add.component';
import { PhysicalServerComponent } from './pages/physical-server/physical-server.component';
import { PhysicalServerAddComponent } from './pages/physical-server/physical-server-add/physical-server-add.component';
import { DomainRegistrarComponent } from './pages/domain-registrar/domain-registrar.component';
import { DomainRegistrarAddComponent } from './pages/domain-registrar/domain-registrar-add/domain-registrar-add.component';
import { ManufacturerComponent } from './pages/manufacturer/manufacturer.component';
import { ManufacturerAddComponent } from './pages/manufacturer/manufacturer-add/manufacturer-add.component';
import { LoginComponent } from './core/login/login.component';
import { DomainComponent } from './pages/domain/domain.component';
import { CloudDedicatedMachineComponent } from './pages/cloud-dedicated-machine/cloud-dedicated-machine.component';
import { CloudDedicatedMachineAddComponent } from './pages/cloud-dedicated-machine/cloud-dedicated-machine-add/cloud-dedicated-machine-add.component';
import { ServerTypeComponent } from './pages/server-type/server-type/server-type.component';
import { ServerTypeAddComponent } from './pages/server-type/server-type-add/server-type-add.component';
import { IpPoolComponent } from './pages/ip-pool/ip-pool.component';
import { IpPoolAddComponent } from './pages/ip-pool/ip-pool-add/ip-pool-add.component';
import { IPAddressComponent }  from './pages/ipaddress/ipaddress.component';
import { IpaddressAddComponent } from './pages/ipaddress/ipaddress-add/ipaddress-add.component';
import { VirtualCloudTemplatesComponent } from './pages/virtual-cloud-templates/virtual-cloud-templates.component';
import { VirtualCloudTemplatesAddComponent } from './pages/virtual-cloud-templates/virtual-cloud-templates-add/virtual-cloud-templates-add.component';
import { DataCenterLocationComponent } from './pages/data-center-location/data-center-location.component';
import { AddDataCenterLocationComponent } from './pages/data-center-location/add-data-center-location/add-data-center-location.component';
import { authGuard } from './core/auth/auth.guard';


export const routes: Routes = [
    { path: 'admin/login', component: LoginComponent },
    { path: 'admin', component: AdminlayoutComponent, 
        canActivate: [authGuard],
        children : [
        { path: 'dashboard', component:DashboardComponent,  title: 'Acbmt'},
        { path: 'processor', component:ProcessorComponent },
        { path: 'processor/add', component:ProcessorAddComponent },
        { path: 'processor/edit/:id', component: ProcessorAddComponent },
        { path: 'processor/family', component:ProcessorFamilyComponent},
        { path: 'processor/family/add', component:ProcessorFamilyAddComponent },
        { path: 'processor/family/edit/:id', component:ProcessorFamilyAddComponent },
        { path: 'operating-system', component:OperatingSystemComponent },
        { path: 'operating-system/add', component:OperatingSystemAddComponent },
        { path: 'operating-system/edit/:id', component: OperatingSystemAddComponent },
        { path: 'operating-system-type', component:OperatingSystemTypeComponent },
        { path: 'operating-system-type/add', component:OperatingSystemTypeAddComponent },
        { path: 'operating-system-type/edit/:id', component:OperatingSystemTypeAddComponent },
        { path: 'harddisk' , component:HarddiskComponent},
        { path: 'harddisk/add', component:HarddiskAddComponent },
        { path: 'harddisk-type', component:HarddiskTypeComponent },
        { path: 'harddisk-type/add', component:HarddiskTypeAddComponent },
        { path: 'harddisk-type/edit/:id', component: HarddiskTypeAddComponent},
        { path: 'domain', component:DomainComponent },
        { path: 'ram', component:RamComponent },
        { path: 'ram/add', component:RamAddComponent },
        { path: 'ram-type', component:RamTypeComponent },
        { path: 'ram-type/edit/:id', component:RamTypeAddComponent },
        { path: 'ram-type/add', component:RamTypeAddComponent },
        { path: 'physical-server', component:PhysicalServerComponent },
        { path: 'physical-server/add', component:PhysicalServerAddComponent },
        { path: 'state', component:StateComponent },
        { path: 'state/add', component:StateAddComponent },
        { path: 'country', component:CountryComponent },
        { path: 'country/add', component:CountryAddComponent },
        { path: 'manufacturer', component:ManufacturerComponent },
        { path: 'manufacturer/add', component: ManufacturerAddComponent },
        { path: 'manufacturer/edit/:id', component:ManufacturerAddComponent },
        { path: 'domain-registrar', component: DomainRegistrarComponent },
        { path: 'domain-registrar/add', component: DomainRegistrarAddComponent },
        { path: 'cloud-dedicated-machine', component: CloudDedicatedMachineComponent  },
        { path: 'cloud-dedicated-machine/add', component: CloudDedicatedMachineAddComponent },
        { path: 'cloud-dedicated-machine/edit/:id', component: CloudDedicatedMachineAddComponent },
        { path: 'server-type', component: ServerTypeComponent },
        { path: 'server-type/add', component: ServerTypeAddComponent },
        { path: 'server-type/edit/:id', component: ServerTypeAddComponent },
        { path: 'ip_pool', component: IpPoolComponent },
        { path: 'ip_pool/add', component: IpPoolAddComponent },
        { path: 'ip_pool/edit/:id', component: IpPoolAddComponent },
        { path: 'ipaddress', component: IPAddressComponent},
        { path: 'ipaddress/add', component: IpaddressAddComponent },
        { path: 'ipaddress/edit/:id', component: IpaddressAddComponent},
        { path: 'virtual-cloud-templates', component: VirtualCloudTemplatesComponent},
        { path: 'virtual-cloud-templates', component: VirtualCloudTemplatesAddComponent},
        { path: 'virtual-cloud-templates', component: VirtualCloudTemplatesAddComponent},
        { path: 'data-center-location', component: DataCenterLocationComponent },
        { path: 'add-data-center-location', component: AddDataCenterLocationComponent },
        { path: 'edit-data-center-location/:id', component: AddDataCenterLocationComponent  }
    ] },
    { path: '', redirectTo: 'admin/login', pathMatch: 'full' }
];
