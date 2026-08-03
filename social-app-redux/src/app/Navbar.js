import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchNotifications, selectAllNotifications } from '../features/notifications/notificationSlice';

export const Navbar = () => {
  const dispatch = useDispatch();
  const notifications = useSelector(selectAllNotifications);
  const totalUnreadNotifications = notifications.filter(notification => !notification.read).length;

  let badgeContent;
  if (totalUnreadNotifications > 0) {
      badgeContent = <span className="badge">{totalUnreadNotifications}</span>;
  }
  
  const fetchNewNotifications = () => {
    dispatch(fetchNotifications());
  };

  return (
    <nav>
      <section>
        <h1>Redux Essentials Example</h1>

        <div className="navContent">
          <div className="navLinks">
            <div  className="navLink">
              <Link to="/">Posts</Link>
              <Link to="/users">Users</Link>
              <Link to="/notifications"><span onClick={fetchNewNotifications}>Notifications</span>{badgeContent}</Link>
            </div>
          </div>
        </div>
      </section>
    </nav>
  )
}
