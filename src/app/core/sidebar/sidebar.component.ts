import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [ RouterOutlet, RouterLink, CommonModule ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  menuSidebar = [
    {
      menu: "Dashboard",
      link: "/admin/dashboard",
      isOpen: false,
      icon: 'c-blue-500 ti-home'
    },

    {
     menu: 'Data Center Location',
     link: 'data-center-location',
     icon: 'c-blue-500 ti-location-pin'
    },

    {
      menu: "Processor",
      link : null,
      isOpen: false,
      icon: 'c-orange-500 ti-layout-list-thumb',
      sub_menu : [
        {
          menu: "Processor",
          link: "/admin/processor",
        },
        {
          menu: "Processor Family",
          link: "/admin/processor/family",
        }
      ]
    },
    
    {
      menu: "Operating System",
      link : null,
      isOpen: false,
      icon: 'c-purple-500 ti-map',
      sub_menu: [
        {
          menu: "Operating System",
          link: "/admin/operating-system"
        },
        {
          menu: "Operating System Type",
          link: "/admin/operating-system-type",
        },
      ]
    },

    {
      menu: "Hard Disk",
      link: null,
      isOpen: false,
      icon: 'c-red-500 ti-files',
      sub_menu: [
        {
          menu: "Hard Disk",
          link: "/admin/harddisk"
        },
        {
          menu: "Hard Disk Type",
          link: "/admin/harddisk-type",
        }
      ]
    },

    {
      menu: "Ram",
      link: null,
      isOpen: false,
      icon: 'c-red-500 ti-bar-chart',
      sub_menu: [
        {
          menu: "Ram",
          link: "/admin/ram"
        },
        {
          menu: "Ram Type",
          link: "/admin/ram-type"
        }
      ]
    },

    {
      menu: "Physical Server",
      link: null,
      isOpen: false,
      icon: 'c-red-500 ti-palette',
      sub_menu: [
        {
          menu: "Physical server",
          link: "/admin/physical-server"
        }
      ]
    },

    {
      menu: "Server Type",
      link: "/admin/server-type",
      icon: 'c-light-blue-500 ti-layout-list-thumb'
    },

    {
      menu: "Manufacturer",
      link: "/admin/manufacturer",
      icon: 'c-light-blue-500 ti-layout-list-thumb'
    },

    {
      menu: "Domain",
      link: "/admin/domain",
      icon: 'c-teal-500 ti-view-list-alt'
    },

    {
      menu: "Domain Registrar",
      link: "/admin/domain-registrar",
      icon: 'c-teal-500 ti-view-list-alt'
    },

    {
      menu: "Cloud Dedicated Machine",
      link: "/admin/cloud-dedicated-machine",
      icon: 'c-teal-500 ti-view-list-alt'
    },

    {
      menu: "Virtual Cloud Templates",
      link: "/admin/virtual-cloud-templates",
      icon: 'c-teal-500 ti-view-list-alt'
    },


    {
      menu: "IP Pool",
      link: "/admin/ip_pool",
      icon: 'c-teal-500 ti-view-list-alt'
    },

    {
      menu: "State",
      link: "/admin/state",
      icon: 'c-light-blue-500 ti-flag-alt'
    },

    {
      menu: "Country",
      link: "/admin/country",
      icon: 'c-light-blue-500 ti-flag-alt'
    }

  ]
 
  toggleDropdown(item: any): void {
      if (item.sub_menu) {
      item.isOpen = !item.isOpen;
    }
  }
  
}
