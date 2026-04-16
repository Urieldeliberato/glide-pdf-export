import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";
import { Car, Calculator, TrendingUp, Wallet, Gauge, Building2, Target, Percent, CalendarDays } from "lucide-react";

const KM_BANDS = ["50", "100", "200", "300", "500"];
const DAYS_IN_MONTH = 30;

const fleet = [
  { id: "GE740120", immatriculation: "GE 740 120", type: "Utilitaire 3.8m3", marque: "Mercedes", carburant: "Diesel", places: 2, m3: 3.024, climatise: true, annee: 2013, kmVehicule: 172596, prixAchat: 6000, interesante: true, rates: { "50": 55.08, "100": 74.36, "200": 100.98, "300": 127.6, "500": 165.24 }, franchiseUpgrade: 15 },
  { id: "GE737933", immatriculation: "GE 737 933", type: "Utilitaire 3.8m3", marque: "Mercedes", carburant: "Diesel", places: 2, m3: 3.024, climatise: true, annee: 2013, kmVehicule: 153632, prixAchat: 6000, interesante: true, rates: { "50": 55.08, "100": 74.36, "200": 100.98, "300": 127.6, "500": 165.24 }, franchiseUpgrade: 15 },
  { id: "GE731418", immatriculation: "GE 731 418", type: "Utilitaire 7m3", marque: "Mercedes", carburant: "Diesel", places: 3, m3: 4.82625, climatise: false, annee: 2013, kmVehicule: 204637, prixAchat: 8000, interesante: true, rates: { "50": 70.6, "100": 87.21, "200": 123.93, "300": 165.24, "500": 192.78 }, franchiseUpgrade: 15 },
  { id: "GE671492", immatriculation: "GE 671 492", type: "Utilitaire 11m3", marque: "Mercedes", carburant: "Diesel", places: 3, m3: 10.944, climatise: false, annee: 2010, kmVehicule: 185456, prixAchat: 9000, interesante: true, rates: { "50": 110.16, "100": 128.52, "200": 169.83, "300": 211.14, "500": 270.81 }, franchiseUpgrade: 15 },
  { id: "GE826449", immatriculation: "GE 826 449", type: "Utilitaire 23m3", marque: "VW", carburant: "Diesel", places: 3, m3: 17.22, climatise: false, annee: 2016, kmVehicule: 70000, prixAchat: 20000, interesante: true, rates: { "50": 165.24, "100": 183.6, "200": 224.91, "300": 266.22, "500": 340.58 }, franchiseUpgrade: 15 },
  { id: "GE727678", immatriculation: "GE 727 678", type: "Utilitaire 23m3", marque: "Mercedes", carburant: "Diesel", places: 3, m3: 17.22, climatise: false, annee: 2012, kmVehicule: 155510, prixAchat: 15000, interesante: true, rates: { "50": 165.24, "100": 183.6, "200": 224.91, "300": 266.22, "500": 340.58 }, franchiseUpgrade: 15 },
  { id: "GE639514", immatriculation: "GE 639 514", type: "Utilitaire 23m3", marque: "Mercedes", carburant: "Diesel", places: 3, m3: 17.22, climatise: false, annee: 2017, kmVehicule: 99760, prixAchat: 20000, interesante: true, rates: { "50": 165.24, "100": 183.6, "200": 224.91, "300": 266.22, "500": 340.58 }, franchiseUpgrade: 15 },
  { id: "GE724652", immatriculation: "GE 724 652", type: "Utilitaire 23m3", marque: "Mercedes", carburant: "Diesel", places: 3, m3: 17.22, climatise: false, annee: 2012, kmVehicule: 135000, prixAchat: 15000, interesante: true, rates: { "50": 165.24, "100": 183.6, "200": 224.91, "300": 266.22, "500": 340.58 }, franchiseUpgrade: 15 },
  { id: "GE723012", immatriculation: "GE 723 012", type: "Utilitaire 23m3", marque: "Mercedes", carburant: "Diesel", places: 3, m3: 17.22, climatise: false, annee: 2012, kmVehicule: 147775, prixAchat: 15000, interesante: true, rates: { "50": 165.24, "100": 183.6, "200": 224.91, "300": 266.22, "500": 340.58 }, franchiseUpgrade: 15, observation: "Permis D1 obligatoire" },
  { id: "GE963419", immatriculation: "GE 963 419", type: "Minibus 12 plcs", marque: "Mercedes", carburant: "Diesel", places: 12, m3: null, climatise: true, annee: 2011, kmVehicule: 156000, prixAchat: 17000, interesante: true, rates: { "100": 229.5, "200": 289.17, "300": 348.84, "500": 449.82 }, franchiseUpgrade: 15, observation: "Permis D1 obligatoire" },
  { id: "GE963420", immatriculation: "GE 963 420", type: "Minibus 14 plcs", marque: "Mercedes", carburant: "Diesel", places: 14, m3: null, climatise: true, annee: 2010, kmVehicule: 98000, prixAchat: 13000, interesante: true, rates: { "100": 247.86, "200": 316.71, "300": 376.38, "500": 477.36 }, franchiseUpgrade: 15, observation: "Permis D1 obligatoire" },
  { id: "GE963421", immatriculation: "GE 963 421", type: "Minibus 12 plcs", marque: "VW", carburant: "Diesel", places: 12, m3: null, climatise: true, annee: 2008, kmVehicule: 44000, prixAchat: 13000, interesante: true, rates: { "100": 229.5, "200": 289.17, "300": 348.84, "500": 449.82 }, franchiseUpgrade: 15, observation: "Permis D1 obligatoire" },
  { id: "GE777831", immatriculation: "GE 777 831", type: "Tourisme", marque: "Fiat", carburant: "Essence", places: 4, m3: null, climatise: true, annee: 2014, kmVehicule: 85000, prixAchat: 7000, interesante: true, rates: { "50": 44.98, "100": 63.34, "200": 100.06, "300": 136.78, "500": 136.78 }, franchiseUpgrade: 15 },
  { id: "GE422902", immatriculation: "GE 422 902", type: "Tourisme", marque: "Mercedes", carburant: "Diesel", places: 5, m3: null, climatise: true, annee: 2011, kmVehicule: 136000, prixAchat: 9000, interesante: false, rates: { "50": 68.75, "100": 84.46, "200": 121.18, "300": 176.26, "500": 176.26 }, franchiseUpgrade: 15 },
];

const fixedCostDefaults = [
  { key: "parking", label: "Alquiler parking", value: 6500 },
  { key: "marketing", label: "Publicidad", value: 1000 },
  { key: "admin", label: "Administración / oficina", value: 1200 },
  { key: "software", label: "Software / herramientas", value: 250 },
  { key: "other", label: "Otros gastos fijos", value: 500 },
];

const variableCostDefaults = {
  seguro: 1800,
  mantenimiento: 1200,
  neumaticos: 500,
  limpieza: 18,
  combustiblePct: 10,
  averiasProvision: 700,
  depreciacionPctAnual: 12,
  comisionPct: 3,
};

const scenarioProfiles = {
  conservador: { label: "Conservador", multiplier: 0.7, avgDays: 2.8, kmBand: "100", franchiseTakeRate: 0.2 },
  base: { label: "Base", multiplier: 1, avgDays: 4.2, kmBand: "200", franchiseTakeRate: 0.35 },
  agresivo: { label: "Agresivo", multiplier: 1.3, avgDays: 6.5, kmBand: "300", franchiseTakeRate: 0.45 },
};

function currency(n) {
  return new Intl.NumberFormat("es-CH", { style: "currency", currency: "CHF", maximumFractionDigits: 2 }).format(Number(n || 0));
}

function percent(n) {
  return `${(Number(n || 0) * 100).toFixed(1)}%`;
}

function getDiscountRate(days) {
  if (days < 10) return 0;
  if (days === 10) return 0.066;
  if (days < 15) {
    const slope = (0.147 - 0.066) / 5;
    return 0.066 + (days - 10) * slope;
  }
  if (days === 15) return 0.147;
  if (days < 30) {
    const slope = (0.358 - 0.147) / 15;
    return 0.147 + (days - 15) * slope;
  }
  return 0.358;
}

function getDailyRate(vehicle, kmBand) {
  if (!vehicle) return 0;
  return vehicle.rates[kmBand] ?? 0;
}

function calcReservation({ vehicle, days, kmBand, franchise }) {
  const dailyRate = getDailyRate(vehicle, kmBand);
  const grossBeforeDiscount = dailyRate * days;
  const discountRate = getDiscountRate(days);
  const discountAmount = grossBeforeDiscount * discountRate;
  const subtotalAfterDiscount = grossBeforeDiscount - discountAmount;
  const franchiseAmount = franchise ? vehicle.franchiseUpgrade : 0;
  const total = subtotalAfterDiscount + franchiseAmount;
  return {
    dailyRate,
    grossBeforeDiscount,
    discountRate,
    discountAmount,
    subtotalAfterDiscount,
    franchiseAmount,
    total,
  };
}

function getBaseDemandScore(vehicle) {
  if (vehicle.type.includes("3.8")) return 18;
  if (vehicle.type.includes("7m3")) return 14;
  if (vehicle.type.includes("11m3")) return 10;
  if (vehicle.type.includes("23m3")) return 8;
  if (vehicle.type.includes("Minibus")) return 6;
  return 9;
}

function buildScenarioRows(profile) {
  return fleet.filter((v) => v.interesante).map((vehicle) => {
    const reservations = Math.max(1, Math.round(getBaseDemandScore(vehicle) * profile.multiplier));
    const avgDays = profile.avgDays;
    const franchiseBookings = Math.round(reservations * profile.franchiseTakeRate);
    return {
      vehicleId: vehicle.id,
      reservations,
      avgDays,
      kmBand: profile.kmBand,
      franchiseBookings,
      active: true,
    };
  });
}

function KPI({ title, value, hint, icon: Icon }) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-2 text-2xl font-semibold">{value}</p>
            {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
          </div>
          <div className="rounded-2xl border p-2">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function NumberField({ label, value, onChange, step = "0.01", min = "0" }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type="number" min={min} step={step} value={value} onChange={(e) => onChange(Number(e.target.value || 0))} />
    </div>
  );
}

export default function RentalBusinessScenarioAnalyzer() {
  const [purchasePrice, setPurchasePrice] = useState(250000);
  const [reservationVehicleId, setReservationVehicleId] = useState(fleet[0].id);
  const [reservationDays, setReservationDays] = useState(3);
  const [reservationKmBand, setReservationKmBand] = useState("200");
  const [reservationFranchise, setReservationFranchise] = useState(false);
  const [reservationList, setReservationList] = useState([]);
  const [fixedCosts, setFixedCosts] = useState(fixedCostDefaults);
  const [variableCosts, setVariableCosts] = useState(variableCostDefaults);
  const [selectedScenario, setSelectedScenario] = useState("base");
  const [scenarioRowsMap, setScenarioRowsMap] = useState({
    conservador: buildScenarioRows(scenarioProfiles.conservador),
    base: buildScenarioRows(scenarioProfiles.base),
    agresivo: buildScenarioRows(scenarioProfiles.agresivo),
  });

  const reservationVehicle = fleet.find((v) => v.id === reservationVehicleId);
  const reservationPreview = calcReservation({
    vehicle: reservationVehicle,
    days: reservationDays,
    kmBand: reservationKmBand,
    franchise: reservationFranchise,
  });

  const monthlyFixedCosts = useMemo(
    () => fixedCosts.reduce((sum, item) => sum + Number(item.value || 0), 0),
    [fixedCosts]
  );

  const interestingFleet = useMemo(() => fleet.filter((v) => v.interesante), []);
  const fleetAssetValue = useMemo(
    () => interestingFleet.reduce((sum, v) => sum + Number(v.prixAchat || 0), 0),
    [interestingFleet]
  );

  const selectedScenarioRows = scenarioRowsMap[selectedScenario] || [];

  const scenarioComputation = useMemo(() => {
    let revenue = 0;
    let daysSold = 0;
    let reservationCount = 0;
    let commissionCost = 0;
    let fuelCost = 0;
    let cleaningCost = 0;
    let perVehicleFixedMonthly = 0;
    let depreciationMonthly = 0;
    const vehicleRows = [];

    selectedScenarioRows.forEach((row) => {
      if (!row.active) return;
      const vehicle = fleet.find((v) => v.id === row.vehicleId);
      if (!vehicle) return;
      const reservations = Number(row.reservations || 0);
      const avgDays = Number(row.avgDays || 0);
      const franchiseBookings = Number(row.franchiseBookings || 0);
      const perBooking = calcReservation({ vehicle, days: avgDays, kmBand: row.kmBand, franchise: false });
      const avgRevenuePerBooking = perBooking.total;
      const totalRevenueVehicle = reservations * avgRevenuePerBooking + franchiseBookings * vehicle.franchiseUpgrade;
      const vehicleDaysSold = reservations * avgDays;
      const utilization = vehicleDaysSold / DAYS_IN_MONTH;
      const insurance = Number(variableCosts.seguro || 0) / interestingFleet.length;
      const maintenance = Number(variableCosts.mantenimiento || 0) / interestingFleet.length;
      const tires = Number(variableCosts.neumaticos || 0) / interestingFleet.length;
      const breakdownProvision = Number(variableCosts.averiasProvision || 0) / interestingFleet.length;
      const depreciation = (Number(vehicle.prixAchat || 0) * Number(variableCosts.depreciacionPctAnual || 0) / 100) / 12;
      const commissions = totalRevenueVehicle * Number(variableCosts.comisionPct || 0) / 100;
      const fuel = totalRevenueVehicle * Number(variableCosts.combustiblePct || 0) / 100;
      const cleaning = reservations * Number(variableCosts.limpieza || 0);
      const variableTotal = insurance + maintenance + tires + breakdownProvision + depreciation + commissions + fuel + cleaning;

      revenue += totalRevenueVehicle;
      daysSold += vehicleDaysSold;
      reservationCount += reservations;
      commissionCost += commissions;
      fuelCost += fuel;
      cleaningCost += cleaning;
      perVehicleFixedMonthly += insurance + maintenance + tires + breakdownProvision;
      depreciationMonthly += depreciation;

      vehicleRows.push({
        immatriculation: vehicle.immatriculation,
        type: vehicle.type,
        reservations,
        avgDays,
        kmBand: row.kmBand,
        revenue: totalRevenueVehicle,
        daysSold: vehicleDaysSold,
        utilization,
        variableTotal,
        margin: totalRevenueVehicle - variableTotal,
      });
    });

    const grossMargin = revenue - (perVehicleFixedMonthly + depreciationMonthly + commissionCost + fuelCost + cleaningCost);
    const ebitda = revenue - (perVehicleFixedMonthly + commissionCost + fuelCost + cleaningCost + monthlyFixedCosts);
    const operatingProfit = ebitda - depreciationMonthly;
    const avgRevenuePerDay = daysSold > 0 ? revenue / daysSold : 0;
    const avgRevenuePerReservation = reservationCount > 0 ? revenue / reservationCount : 0;
    const breakEvenRevenue = 1 - ((Number(variableCosts.comisionPct || 0) + Number(variableCosts.combustiblePct || 0)) / 100);
    const fullyFixed = monthlyFixedCosts + perVehicleFixedMonthly + cleaningCost + depreciationMonthly;
    const monthlyBreakEvenRevenue = breakEvenRevenue > 0 ? fullyFixed / breakEvenRevenue : 0;
    const paybackMonths = operatingProfit > 0 ? purchasePrice / operatingProfit : null;
    const annualOperatingProfit = operatingProfit * 12;
    const roiAnnual = purchasePrice > 0 ? annualOperatingProfit / purchasePrice : 0;

    return {
      revenue,
      daysSold,
      reservationCount,
      grossMargin,
      ebitda,
      operatingProfit,
      avgRevenuePerDay,
      avgRevenuePerReservation,
      monthlyBreakEvenRevenue,
      paybackMonths,
      roiAnnual,
      vehicleRows,
    };
  }, [selectedScenarioRows, variableCosts, interestingFleet.length, monthlyFixedCosts, purchasePrice]);

  const scenarioComparison = useMemo(() => {
    return Object.keys(scenarioRowsMap).map((scenarioKey) => {
      const rows = scenarioRowsMap[scenarioKey];
      let revenue = 0;
      let operatingProfit = 0;
      let daysSold = 0;
      rows.forEach((row) => {
        if (!row.active) return;
        const vehicle = fleet.find((v) => v.id === row.vehicleId);
        if (!vehicle) return;
        const bookings = Number(row.reservations || 0);
        const avgDays = Number(row.avgDays || 0);
        const franchiseBookings = Number(row.franchiseBookings || 0);
        const bookingCalc = calcReservation({ vehicle, days: avgDays, kmBand: row.kmBand, franchise: false });
        const totalRevenueVehicle = bookings * bookingCalc.total + franchiseBookings * vehicle.franchiseUpgrade;
        const insurance = Number(variableCosts.seguro || 0) / interestingFleet.length;
        const maintenance = Number(variableCosts.mantenimiento || 0) / interestingFleet.length;
        const tires = Number(variableCosts.neumaticos || 0) / interestingFleet.length;
        const breakdownProvision = Number(variableCosts.averiasProvision || 0) / interestingFleet.length;
        const depreciation = (Number(vehicle.prixAchat || 0) * Number(variableCosts.depreciacionPctAnual || 0) / 100) / 12;
        const commissions = totalRevenueVehicle * Number(variableCosts.comisionPct || 0) / 100;
        const fuel = totalRevenueVehicle * Number(variableCosts.combustiblePct || 0) / 100;
        const cleaning = bookings * Number(variableCosts.limpieza || 0);
        const monthlyFixedAllocated = monthlyFixedCosts / 3;
        const totalCosts = insurance + maintenance + tires + breakdownProvision + depreciation + commissions + fuel + cleaning + monthlyFixedAllocated;
        revenue += totalRevenueVehicle;
        operatingProfit += totalRevenueVehicle - totalCosts;
        daysSold += bookings * avgDays;
      });
      return {
        escenario: scenarioProfiles[scenarioKey].label,
        ingresos: Number(revenue.toFixed(2)),
        beneficio: Number(operatingProfit.toFixed(2)),
        ocupacion: Number(((daysSold / (interestingFleet.length * DAYS_IN_MONTH)) * 100).toFixed(1)),
      };
    });
  }, [scenarioRowsMap, variableCosts, interestingFleet.length, monthlyFixedCosts]);

  const sensitivityData = useMemo(() => {
    const baseRevenue = scenarioComputation.revenue;
    const baseOp = scenarioComputation.operatingProfit;
    return [-20, -10, 0, 10, 20, 30].map((pct) => ({
      variacion: `${pct > 0 ? "+" : ""}${pct}%`,
      ingresos: Number((baseRevenue * (1 + pct / 100)).toFixed(2)),
      beneficio: Number((baseOp * (1 + pct / 100)).toFixed(2)),
    }));
  }, [scenarioComputation]);

  function updateFixedCost(index, value) {
    setFixedCosts((prev) => prev.map((item, i) => (i === index ? { ...item, value } : item)));
  }

  function updateVariableCost(key, value) {
    setVariableCosts((prev) => ({ ...prev, [key]: value }));
  }

  function addReservation() {
    if (!reservationVehicle) return;
    const calc = calcReservation({
      vehicle: reservationVehicle,
      days: reservationDays,
      kmBand: reservationKmBand,
      franchise: reservationFranchise,
    });
    setReservationList((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        immatriculation: reservationVehicle.immatriculation,
        type: reservationVehicle.type,
        days: reservationDays,
        kmBand: reservationKmBand,
        franchise: reservationFranchise,
        total: calc.total,
        dailyRate: calc.dailyRate,
        discountRate: calc.discountRate,
      },
    ]);
  }

  function removeReservation(id) {
    setReservationList((prev) => prev.filter((item) => item.id !== id));
  }

  function updateScenarioRow(scenarioKey, vehicleId, patch) {
    setScenarioRowsMap((prev) => ({
      ...prev,
      [scenarioKey]: prev[scenarioKey].map((row) => (row.vehicleId === vehicleId ? { ...row, ...patch } : row)),
    }));
  }

  const reservationPortfolioTotal = reservationList.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl p-6 md:p-8">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              <Building2 className="h-4 w-4" />
              Analizador de modelo de negocio · alquiler de vehículos
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">Simulador profesional de escenarios</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600">
              Evalúa ingresos por reserva, escenarios mensuales, costos fijos, costos variables, utilización de flota,
              EBITDA operativo, punto de equilibrio y retorno sobre compra de la empresa.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-2xl border bg-slate-50 p-4">
              <p className="text-xs text-muted-foreground">Valor flota cargada</p>
              <p className="mt-1 text-xl font-semibold">{currency(fleetAssetValue)}</p>
            </div>
            <div className="rounded-2xl border bg-slate-50 p-4">
              <p className="text-xs text-muted-foreground">Precio compra del negocio</p>
              <Input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(Number(e.target.value || 0))} className="mt-2" />
            </div>
          </div>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid h-auto w-full grid-cols-2 gap-2 rounded-2xl bg-transparent p-0 md:grid-cols-5">
            <TabsTrigger value="dashboard" className="rounded-2xl border bg-white py-3">Dashboard</TabsTrigger>
            <TabsTrigger value="reservas" className="rounded-2xl border bg-white py-3">Reserva unitaria</TabsTrigger>
            <TabsTrigger value="escenarios" className="rounded-2xl border bg-white py-3">Escenarios mensuales</TabsTrigger>
            <TabsTrigger value="costos" className="rounded-2xl border bg-white py-3">Costos y supuestos</TabsTrigger>
            <TabsTrigger value="flota" className="rounded-2xl border bg-white py-3">Base de flota</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              <KPI title="Ingresos mensuales" value={currency(scenarioComputation.revenue)} hint={`Escenario ${scenarioProfiles[selectedScenario].label}`} icon={Wallet} />
              <KPI title="EBITDA operativo" value={currency(scenarioComputation.ebitda)} hint="Antes de depreciación" icon={TrendingUp} />
              <KPI title="Beneficio operativo" value={currency(scenarioComputation.operatingProfit)} hint="Después de depreciación" icon={Target} />
              <KPI title="Punto de equilibrio" value={currency(scenarioComputation.monthlyBreakEvenRevenue)} hint="Ingresos mensuales necesarios" icon={Calculator} />
              <KPI title="Ingreso promedio por día" value={currency(scenarioComputation.avgRevenuePerDay)} hint="Mix actual de reservas" icon={CalendarDays} />
              <KPI title="Ingreso promedio por reserva" value={currency(scenarioComputation.avgRevenuePerReservation)} hint="Ticket medio" icon={Percent} />
              <KPI title="ROI anual estimado" value={percent(scenarioComputation.roiAnnual)} hint="Sobre precio de compra cargado" icon={Gauge} />
              <KPI title="Payback estimado" value={scenarioComputation.paybackMonths ? `${scenarioComputation.paybackMonths.toFixed(1)} meses` : "N/A"} hint="Recuperación de inversión" icon={Car} />
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2 rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Comparación de escenarios</CardTitle>
                  <CardDescription>Conservador, base y agresivo. Puedes editar cada supuesto en la pestaña de escenarios.</CardDescription>
                </CardHeader>
                <CardContent className="h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={scenarioComparison}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="escenario" />
                      <YAxis />
                      <Tooltip formatter={(value) => currency(value)} />
                      <Legend />
                      <Bar dataKey="ingresos" name="Ingresos" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="beneficio" name="Beneficio operativo" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Escenario activo</CardTitle>
                  <CardDescription>Selecciona el escenario que alimenta el dashboard principal.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select value={selectedScenario} onValueChange={setSelectedScenario}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="conservador">Conservador</SelectItem>
                      <SelectItem value="base">Base</SelectItem>
                      <SelectItem value="agresivo">Agresivo</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="rounded-2xl border bg-slate-50 p-4 text-sm">
                    <p className="font-medium">Resumen del escenario {scenarioProfiles[selectedScenario].label}</p>
                    <div className="mt-3 space-y-2 text-slate-600">
                      <div className="flex justify-between"><span>Reservas mensuales</span><span>{scenarioComputation.reservationCount}</span></div>
                      <div className="flex justify-between"><span>Días vendidos</span><span>{scenarioComputation.daysSold.toFixed(1)}</span></div>
                      <div className="flex justify-between"><span>Margen bruto</span><span>{currency(scenarioComputation.grossMargin)}</span></div>
                      <div className="flex justify-between"><span>Costos fijos mensuales</span><span>{currency(monthlyFixedCosts)}</span></div>
                    </div>
                  </div>
                  <div className="rounded-2xl border bg-slate-50 p-4 text-xs text-slate-600">
                    El modelo aplica tarifa diaria por tramo de km, multiplica por días y usa un descuento progresivo desde 10 días.
                    La mejora de franquicia suma CHF 15 por reserva.
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <Card className="rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Sensibilidad del beneficio</CardTitle>
                  <CardDescription>Impacto simplificado por variación de ingresos.</CardDescription>
                </CardHeader>
                <CardContent className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sensitivityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="variacion" />
                      <YAxis />
                      <Tooltip formatter={(value) => currency(value)} />
                      <Legend />
                      <Line type="monotone" dataKey="ingresos" name="Ingresos" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="beneficio" name="Beneficio operativo" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Utilización por vehículo</CardTitle>
                  <CardDescription>Vehículos activos del escenario seleccionado.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {scenarioComputation.vehicleRows.slice(0, 8).map((row) => (
                    <div key={row.immatriculation} className="rounded-2xl border p-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium">{row.immatriculation}</p>
                          <p className="text-xs text-muted-foreground">{row.type}</p>
                        </div>
                        <Badge variant="secondary">{(row.utilization * 100).toFixed(1)}%</Badge>
                      </div>
                      <div className="mt-2 flex justify-between text-sm text-slate-600">
                        <span>Ingresos: {currency(row.revenue)}</span>
                        <span>Margen: {currency(row.margin)}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reservas" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-1 rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Constructor de reserva</CardTitle>
                  <CardDescription>Simula una reserva individual y añádela a una cartera de pruebas.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Vehículo</Label>
                    <Select value={reservationVehicleId} onValueChange={setReservationVehicleId}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {fleet.map((v) => (
                          <SelectItem key={v.id} value={v.id}>{v.immatriculation} · {v.type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <NumberField label="Días de alquiler" value={reservationDays} onChange={setReservationDays} step="1" min="1" />
                  <div className="space-y-2">
                    <Label>Tramo de km</Label>
                    <Select value={reservationKmBand} onValueChange={setReservationKmBand}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {KM_BANDS.filter((km) => reservationVehicle?.rates?.[km]).map((km) => (
                          <SelectItem key={km} value={km}>{km} km</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border p-3">
                    <Checkbox checked={reservationFranchise} onCheckedChange={(v) => setReservationFranchise(Boolean(v))} />
                    <div>
                      <p className="text-sm font-medium">Reducir franquicia</p>
                      <p className="text-xs text-muted-foreground">Añade CHF 15 por reserva</p>
                    </div>
                  </div>
                  <Button className="w-full rounded-2xl" onClick={addReservation}>Añadir a cartera simulada</Button>
                </CardContent>
              </Card>

              <Card className="xl:col-span-2 rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Vista previa de precio</CardTitle>
                  <CardDescription>Cálculo automático según km, días y descuento progresivo.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    <div className="rounded-2xl border p-4"><p className="text-xs text-muted-foreground">Tarifa diaria</p><p className="mt-1 text-xl font-semibold">{currency(reservationPreview.dailyRate)}</p></div>
                    <div className="rounded-2xl border p-4"><p className="text-xs text-muted-foreground">Subtotal bruto</p><p className="mt-1 text-xl font-semibold">{currency(reservationPreview.grossBeforeDiscount)}</p></div>
                    <div className="rounded-2xl border p-4"><p className="text-xs text-muted-foreground">Descuento aplicado</p><p className="mt-1 text-xl font-semibold">{currency(reservationPreview.discountAmount)}</p><p className="text-xs text-muted-foreground">{(reservationPreview.discountRate * 100).toFixed(1)}%</p></div>
                    <div className="rounded-2xl border p-4"><p className="text-xs text-muted-foreground">Subtotal neto</p><p className="mt-1 text-xl font-semibold">{currency(reservationPreview.subtotalAfterDiscount)}</p></div>
                    <div className="rounded-2xl border p-4"><p className="text-xs text-muted-foreground">Franquicia</p><p className="mt-1 text-xl font-semibold">{currency(reservationPreview.franchiseAmount)}</p></div>
                    <div className="rounded-2xl border bg-slate-900 p-4 text-white"><p className="text-xs text-slate-300">Total reserva</p><p className="mt-1 text-2xl font-semibold">{currency(reservationPreview.total)}</p></div>
                  </div>

                  <Separator className="my-6" />

                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-medium">Cartera de reservas simuladas</h3>
                      <p className="text-sm text-muted-foreground">Ideal para construir micro-escenarios manuales.</p>
                    </div>
                    <div className="rounded-2xl border bg-slate-50 px-4 py-2 text-sm font-medium">
                      Total cartera: {currency(reservationPortfolioTotal)}
                    </div>
                  </div>

                  <div className="mt-4 overflow-x-auto rounded-2xl border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehículo</TableHead>
                          <TableHead>Días</TableHead>
                          <TableHead>KM</TableHead>
                          <TableHead>Tarifa diaria</TableHead>
                          <TableHead>Descuento</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {reservationList.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={7} className="text-center text-muted-foreground">Todavía no agregaste reservas simuladas.</TableCell>
                          </TableRow>
                        ) : reservationList.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{item.immatriculation} · {item.type}</TableCell>
                            <TableCell>{item.days}</TableCell>
                            <TableCell>{item.kmBand} km</TableCell>
                            <TableCell>{currency(item.dailyRate)}</TableCell>
                            <TableCell>{(item.discountRate * 100).toFixed(1)}%</TableCell>
                            <TableCell>{currency(item.total)}</TableCell>
                            <TableCell><Button variant="outline" size="sm" onClick={() => removeReservation(item.id)}>Quitar</Button></TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="escenarios" className="space-y-6">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Configuración de escenarios</CardTitle>
                <CardDescription>Edita hipótesis por vehículo para los escenarios conservador, base y agresivo.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <Select value={selectedScenario} onValueChange={setSelectedScenario}>
                    <SelectTrigger className="max-w-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="conservador">Conservador</SelectItem>
                      <SelectItem value="base">Base</SelectItem>
                      <SelectItem value="agresivo">Agresivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="overflow-x-auto rounded-2xl border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Activo</TableHead>
                        <TableHead>Vehículo</TableHead>
                        <TableHead>Reservas/mes</TableHead>
                        <TableHead>Días promedio</TableHead>
                        <TableHead>KM</TableHead>
                        <TableHead>Franquicias</TableHead>
                        <TableHead>Ingreso estimado</TableHead>
                        <TableHead>Utilización</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedScenarioRows.map((row) => {
                        const vehicle = fleet.find((v) => v.id === row.vehicleId);
                        const calc = calcReservation({ vehicle, days: Number(row.avgDays || 0), kmBand: row.kmBand, franchise: false });
                        const revenue = Number(row.reservations || 0) * calc.total + Number(row.franchiseBookings || 0) * (vehicle?.franchiseUpgrade || 0);
                        const utilization = ((Number(row.reservations || 0) * Number(row.avgDays || 0)) / DAYS_IN_MONTH) * 100;
                        return (
                          <TableRow key={row.vehicleId}>
                            <TableCell>
                              <Checkbox checked={row.active} onCheckedChange={(v) => updateScenarioRow(selectedScenario, row.vehicleId, { active: Boolean(v) })} />
                            </TableCell>
                            <TableCell>
                              <div>
                                <p className="font-medium">{vehicle?.immatriculation}</p>
                                <p className="text-xs text-muted-foreground">{vehicle?.type}</p>
                              </div>
                            </TableCell>
                            <TableCell><Input type="number" min="0" value={row.reservations} onChange={(e) => updateScenarioRow(selectedScenario, row.vehicleId, { reservations: Number(e.target.value || 0) })} className="w-24" /></TableCell>
                            <TableCell><Input type="number" min="1" step="0.1" value={row.avgDays} onChange={(e) => updateScenarioRow(selectedScenario, row.vehicleId, { avgDays: Number(e.target.value || 0) })} className="w-24" /></TableCell>
                            <TableCell>
                              <Select value={row.kmBand} onValueChange={(value) => updateScenarioRow(selectedScenario, row.vehicleId, { kmBand: value })}>
                                <SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  {KM_BANDS.filter((km) => vehicle?.rates?.[km]).map((km) => <SelectItem key={km} value={km}>{km}</SelectItem>)}
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell><Input type="number" min="0" value={row.franchiseBookings} onChange={(e) => updateScenarioRow(selectedScenario, row.vehicleId, { franchiseBookings: Number(e.target.value || 0) })} className="w-24" /></TableCell>
                            <TableCell>{currency(revenue)}</TableCell>
                            <TableCell>{utilization.toFixed(1)}%</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="costos" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <Card className="rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Gastos fijos mensuales</CardTitle>
                  <CardDescription>Estos costos se descuentan del resultado mensual del negocio.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {fixedCosts.map((item, index) => (
                    <NumberField key={item.key} label={item.label} value={item.value} onChange={(value) => updateFixedCost(index, value)} />
                  ))}
                  <div className="rounded-2xl border bg-slate-50 p-4 font-medium">Total gastos fijos: {currency(monthlyFixedCosts)}</div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm">
                <CardHeader>
                  <CardTitle>Costos variables y provisiones</CardTitle>
                  <CardDescription>Modelo mensual por flota y porcentajes sobre ingresos.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <NumberField label="Seguro mensual flota" value={variableCosts.seguro} onChange={(value) => updateVariableCost("seguro", value)} />
                  <NumberField label="Mantenimiento mensual" value={variableCosts.mantenimiento} onChange={(value) => updateVariableCost("mantenimiento", value)} />
                  <NumberField label="Neumáticos mensual" value={variableCosts.neumaticos} onChange={(value) => updateVariableCost("neumaticos", value)} />
                  <NumberField label="Limpieza por reserva" value={variableCosts.limpieza} onChange={(value) => updateVariableCost("limpieza", value)} />
                  <NumberField label="Combustible (% ingresos)" value={variableCosts.combustiblePct} onChange={(value) => updateVariableCost("combustiblePct", value)} />
                  <NumberField label="Averías / provisión mensual" value={variableCosts.averiasProvision} onChange={(value) => updateVariableCost("averiasProvision", value)} />
                  <NumberField label="Depreciación anual (% sobre valor vehículo)" value={variableCosts.depreciacionPctAnual} onChange={(value) => updateVariableCost("depreciacionPctAnual", value)} />
                  <NumberField label="Comisión venta/plataforma (% ingresos)" value={variableCosts.comisionPct} onChange={(value) => updateVariableCost("comisionPct", value)} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="flota" className="space-y-6">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle>Flota precargada</CardTitle>
                <CardDescription>Base inicial construida con la información que adjuntaste. Puedes usarla como base de evaluación.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto rounded-2xl border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Immatriculation</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Marca</TableHead>
                        <TableHead>Precio vehículo</TableHead>
                        <TableHead>50 km</TableHead>
                        <TableHead>100 km</TableHead>
                        <TableHead>200 km</TableHead>
                        <TableHead>300 km</TableHead>
                        <TableHead>500 km</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {fleet.map((v) => (
                        <TableRow key={v.id}>
                          <TableCell>{v.immatriculation}</TableCell>
                          <TableCell>{v.type}</TableCell>
                          <TableCell>{v.marque}</TableCell>
                          <TableCell>{currency(v.prixAchat)}</TableCell>
                          <TableCell>{v.rates["50"] ? currency(v.rates["50"]) : "—"}</TableCell>
                          <TableCell>{v.rates["100"] ? currency(v.rates["100"]) : "—"}</TableCell>
                          <TableCell>{v.rates["200"] ? currency(v.rates["200"]) : "—"}</TableCell>
                          <TableCell>{v.rates["300"] ? currency(v.rates["300"]) : "—"}</TableCell>
                          <TableCell>{v.rates["500"] ? currency(v.rates["500"]) : "—"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
