        import React from 'react';
        import { Card, Row, Col, Statistic } from 'antd';
        import { UserOutlined, DollarOutlined, ShoppingCartOutlined } from '@ant-design/icons';

        export default function Dashboard() {
          return (
            <div>
              <Row gutter={16}>
                <Col span={8}>
                  <Card>
                    <Statistic title="Users" value={1128} prefix={<UserOutlined />} />
                  </Card>
                </Col>
                <Col span={8}>
                  <Card>
                    <Statistic title="Revenue" value={93500} prefix={<DollarOutlined />} suffix="₹" />
                  </Card>
                </Col>
                <Col span={8}>
                  <Card>
                    <Statistic title="Orders" value={320} prefix={<ShoppingCartOutlined />} />
                  </Card>
                </Col>
              </Row>
              <Card style={{ marginTop: 24 }}>
                <h3>Welcome to the Admin Dashboard</h3>
                <p>This is a modern, responsive admin panel built with React and Ant Design.</p>
              </Card>
            </div>
          );
        }