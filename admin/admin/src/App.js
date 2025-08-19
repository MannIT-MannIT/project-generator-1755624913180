import React from 'react';
import { Layout, Menu, Breadcrumb } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined
} from '@ant-design/icons';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Settings from './pages/Settings';
import './App.css';

const { Header, Content, Sider } = Layout;

function App() {
  const [selectedKey, setSelectedKey] = React.useState('dashboard');
  let Page;
  switch(selectedKey) {
    case 'users': Page = <Users />; break;
    case 'settings': Page = <Settings />; break;
    default: Page = <Dashboard />;
  }
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div className="logo" style={{ color: 'white', textAlign: 'center', padding: 16, fontWeight: 700 }}>Admin Panel</div>
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]} onClick={e => setSelectedKey(e.key)}>
          <Menu.Item key="dashboard" icon={<DashboardOutlined />}>Dashboard</Menu.Item>
          <Menu.Item key="users" icon={<UserOutlined />}>Users</Menu.Item>
          <Menu.Item key="settings" icon={<SettingOutlined />}>Settings</Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: 0 }} />
        <Content style={{ margin: '24px 16px 0' }}>
          <Breadcrumb style={{ margin: '16px 0' }}>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item>{selectedKey.charAt(0).toUpperCase() + selectedKey.slice(1)}</Breadcrumb.Item>
          </Breadcrumb>
          <div style={{ padding: 24, background: '#fff', minHeight: 360 }}>
            {Page}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;
