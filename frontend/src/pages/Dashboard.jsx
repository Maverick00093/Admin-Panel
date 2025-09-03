import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiUsers, HiUserGroup, HiAcademicCap, HiCurrencyDollar } from 'react-icons/hi';
import Card from '../components/Card';
import api from '../api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalStaff: 0,
    totalCourses: 25, // dummy
    totalFees: 150000, // dummy
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [studentsRes, staffRes] = await Promise.all([
        api.get('/students'),
        api.get('/staff')
      ]);

      setStats(prev => ({
        ...prev,
        totalStudents: studentsRes.data.total || studentsRes.data.students?.length || 0,
        totalStaff: staffRes.data.total || staffRes.data.staff?.length || 0,
      }));
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const cardData = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: HiUsers,
      color: 'blue',
      trend: 12
    },
    {
      title: 'Total Staff',
      value: stats.totalStaff,
      icon: HiUserGroup,
      color: 'green',
      trend: 5
    },
    {
      title: 'Total Courses',
      value: stats.totalCourses,
      icon: HiAcademicCap,
      color: 'purple',
      trend: 8
    },
    {
      title: 'Total Fees',
      value: `₹${stats.totalFees.toLocaleString()}`,
      icon: HiCurrencyDollar,
      color: 'orange',
      trend: 15
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between"
      >
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleString()}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardData.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card {...card} />
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-4 border-2 border-dashed border-blue-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-center"
          >
            <HiUsers className="mx-auto mb-2 text-blue-500" size={32} />
            <span className="text-blue-700 font-medium">Add New Student</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-4 border-2 border-dashed border-green-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all duration-200 text-center"
          >
            <HiUserGroup className="mx-auto mb-2 text-green-500" size={32} />
            <span className="text-green-700 font-medium">Add New Staff</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-4 border-2 border-dashed border-purple-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 text-center"
          >
            <HiAcademicCap className="mx-auto mb-2 text-purple-500" size={32} />
            <span className="text-purple-700 font-medium">Manage Courses</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-lg p-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { action: 'New student enrolled', time: '2 hours ago', type: 'student' },
            { action: 'Staff member updated', time: '5 hours ago', type: 'staff' },
            { action: 'Settings modified', time: '1 day ago', type: 'settings' },
          ].map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="flex items-center p-3 bg-gray-50 rounded-lg"
            >
              <div className={`w-3 h-3 rounded-full mr-3 ${
                activity.type === 'student' ? 'bg-blue-500' :
                activity.type === 'staff' ? 'bg-green-500' : 'bg-purple-500'
              }`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
