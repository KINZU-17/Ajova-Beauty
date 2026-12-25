import { useEffect, useState } from "react";
import { fetchServices, fetchSlots, hasApi } from "../services/api.js";

export function useBackendSync(branchId, date) {
  const [serviceOverrides, setServiceOverrides] = useState({});
  const [bookedTimes, setBookedTimes] = useState([]);

  useEffect(() => {
    if (!hasApi) return undefined;
    let active = true;
    fetchServices()
      .then((data) => {
        if (!active || !Array.isArray(data.groups)) return;
        const overrides = {};
        for (const group of data.groups) {
          for (const service of group.services || []) {
            overrides[service.id] = { price: service.price, duration: service.duration };
          }
        }
        setServiceOverrides(overrides);
      })
      .catch(() => {
        // Fallback silently to static catalog when Server/ is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hasApi || !date) return undefined;
    let active = true;
    fetchSlots(branchId, date)
      .then((data) => {
        if (active && Array.isArray(data.bookedTimes)) setBookedTimes(data.bookedTimes);
      })
      .catch(() => {
        if (active) setBookedTimes([]);
      });
    return () => {
      active = false;
    };
  }, [branchId, date]);

  return { serviceOverrides, bookedTimes, setBookedTimes, hasApi };
}
