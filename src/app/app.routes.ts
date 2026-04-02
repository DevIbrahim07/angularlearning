import { Routes } from '@angular/router';
import { Header } from './components/header/header';
import { ControlFlow } from './components/control-flow/control-flow';
import { DataBinding } from './components/data-binding/data-binding';

import { Signal } from './components/signal/signal';
import { Attribute } from './components/attribute/attribute';
import { NotFound } from './components/not-found/not-found';
import { Routing } from './components/routing/routing';
import { NestedRouting } from './components/routing/nested-routing/nested-routing';
import { Photos } from './components/photos/photos';
import { User } from './components/user/user';
import { Login } from './components/login/login';
import { Layout } from './components/layout/layout';
import { authGuard } from './guard/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'controlflow',
        component: ControlFlow,
      },
      {
        path: 'data-binding',
        component: DataBinding,
        canActivate: [authGuard],
      },
      {
        path: 'signal',
        component: Signal,
      },
      {
        path: 'attribute',
        component: Attribute,
      },
      {
        path: 'photos',
        component: Photos,
      },
      {
        path: 'user',
        component: User,
      },
      {
        path: 'routing',
        component: Routing,
        children: [
          {
            path: 'nested-routing',
            component: NestedRouting,
          },
        ],
      },
    ],
  },

  {
    path: '**',
    component: NotFound,
  },
];
