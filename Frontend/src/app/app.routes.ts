import { RouterModule, Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Pagenotfound } from './pages/pagenotfound/pagenotfound';
import { Home } from './pages/home/home';
import { Menubar } from './components/menubar/menubar';
import { AuthGuard } from './core/auth/auth-guard';
import { Landingpage } from './pages/landingpage/landingpage';
import { Registeruser } from './pages/registeruser/registeruser';
import { Admindashboard } from './pages/admin/admindashboard/admindashboard';
import { Adminhome } from './pages/admin/adminhome/adminhome';
import { Adminuserpage } from './pages/admin/adminuserpage/adminuserpage';
import { ProfileComponent } from './components/profilecomponent/profilecomponent';
import { Managerdashboard } from './pages/manager/managerdashboard/managerdashboard';
import { Managerhome } from './pages/manager/managerhome/managerhome';
import { Managertaskpage } from './pages/manager/managertaskpage/managertaskpage';
import { Managerleavepage } from './pages/manager/managerleavepage/managerleavepage';
import { Employeedashboard } from './pages/employee/employeedashboard/employeedashboard';
import { Employeetask } from './pages/employee/employeetask/employeetask';
import { Employeeleave } from './pages/employee/employeeleave/employeeleave';
import { Tasklistpage } from './pages/manager/tasklistpage/tasklistpage';
import { Alltasks } from './pages/manager/alltasks/alltasks';

export const routes: Routes = [
    {
        path: '',
        component: Landingpage, // Default route redirects to Login
    },
    {
        path: 'login',
        component: Login, // Explicit Login route
    },
    {
        path: 'register',
        component: Registeruser, // Explicit Login route
    },
    // Admin route with children
    {
        path: 'admin/dashboard',
        component: Admindashboard,
        canActivate: [AuthGuard],
        data: { expectedRole: 'admin' },// single role
        children: [
            { path: '', redirectTo: 'adminhome', pathMatch: 'full' }, // default redirect
            { path: 'adminhome', component: Adminhome },
            { path: 'adminuser', component: Adminuserpage },
            { path: 'profile', component: ProfileComponent }

        ]
    },
    {
        path: 'manager/dashboard',
        component: Managerdashboard, // Explicit Login route
        canActivate: [AuthGuard],       // Protect dashboard route, require login
        data: { expectedRole: ['manager'] },
        children: [
            { path: '', redirectTo: 'managerhome', pathMatch: 'full' }, // Default dashboard child route
            { path: 'managerhome', component: Managerhome }, // Dashboard home manageralltask
            { path: 'managertask', component: Managertaskpage },
            { path: 'managerleave', component: Managerleavepage },
            { path: 'managertasklist', component: Tasklistpage },
            { path: 'manageralltask', component: Alltasks },
            { path: 'profile', component: ProfileComponent },

        ]
    },
    {
        path: 'employee/dashboard',
        component: Employeedashboard, // Explicit Login route
        canActivate: [AuthGuard],       // Protect dashboard route, require login
        data: { expectedRole: ['employee'] },
        children: [
            { path: '', redirectTo: 'employeetask', pathMatch: 'full' }, // Default dashboard child route

            { path: 'employeetask', component: Employeetask },
            { path: 'employeeleave', component: Employeeleave },
            { path: 'profile', component: ProfileComponent }

        ]
    },

    {
        path: '**',
        component: Pagenotfound, // Wildcard route for unmatched paths
    },
];
