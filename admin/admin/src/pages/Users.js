import React from 'react';
        import { Table, Tag } from 'antd';

        const data = [
          { key: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
          { key: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Inactive' },
        ];

        export default function Users() {
          return (
            <Table
              columns={[
                { title: 'Name', dataIndex: 'name', key: 'name' },
                { title: 'Email', dataIndex: 'email', key: 'email' },
                { title: 'Role', dataIndex: 'role', key: 'role' },
                { title: 'Status', dataIndex: 'status', key: 'status', render: status =>
                  <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
                },
              ]}
              dataSource={data}
              pagination={false}
              title={() => 'User Management'}
            />
          );
        }