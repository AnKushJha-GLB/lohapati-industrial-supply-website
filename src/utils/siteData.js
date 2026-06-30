import {
  BadgeCheck,
  Boxes,
  Building2,
  Clock3,
  Drill,
  Factory,
  Hammer,
  HardHat,
  PackageCheck,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';

export const business = {
  name: 'Lohapati Industrial Supply Co.',
  phone: '+1 (555) 482-1930',
  whatsapp: '15554821930',
  email: 'sales@forgelinehardware.com',
  address: '2180 Industrial Park Road, Houston, TX 77002',
  hours: 'Mon-Sat, 7:00 AM - 7:00 PM',
};

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const services = [
  {
    title: 'Hardware Supplies',
    text: 'Fasteners, hinges, anchors, adhesives, locks, fittings, and everyday job-site consumables stocked for fast pickup.',
    icon: Boxes,
  },
  {
    title: 'Construction Materials',
    text: 'Cement, steel sections, timber, sheets, aggregates, sealants, and finishing materials sourced from trusted suppliers.',
    icon: Building2,
  },
  {
    title: 'Industrial Tools',
    text: 'Power tools, hand tools, cutting wheels, welding accessories, measuring equipment, and workshop essentials.',
    icon: Drill,
  },
  {
    title: 'Bulk Procurement',
    text: 'Contractor pricing, recurring supply plans, site delivery, and custom sourcing for commercial and industrial projects.',
    icon: Truck,
  },
];

export const categories = [
  { title: 'Power Tools', count: '180+ items', icon: Drill },
  { title: 'Steel & Metals', count: '70+ grades', icon: Factory },
  { title: 'Safety Gear', count: '120+ SKUs', icon: HardHat },
  { title: 'Fasteners', count: '300+ sizes', icon: PackageCheck },
  { title: 'Hand Tools', count: '220+ tools', icon: Hammer },
  { title: 'Plumbing', count: '150+ fittings', icon: Wrench },
];

export const trustMetrics = [
  { value: '24+', label: 'Years in supply' },
  { value: '8k+', label: 'Products stocked' },
  { value: '1.2k+', label: 'Contractor accounts' },
  { value: '98%', label: 'On-time fulfillment' },
];

export const reasons = [
  {
    title: 'Reliable inventory',
    text: 'Critical materials and consumables are stocked with reorder discipline, reducing downtime for crews.',
    icon: PackageCheck,
  },
  {
    title: 'Experienced guidance',
    text: 'Our counter team understands trade requirements, substitutions, compatibility, and site constraints.',
    icon: BadgeCheck,
  },
  {
    title: 'Fast delivery',
    text: 'Local routing and supplier coordination keep urgent orders moving from warehouse to job site.',
    icon: Clock3,
  },
  {
    title: 'Certified brands',
    text: 'We prioritize compliant, warranty-backed products from manufacturers trusted by builders.',
    icon: ShieldCheck,
  },
];

export const galleryItems = [
  {
    title: 'Industrial Fastener Wall',
    category: 'Hardware',
    image: 'https://images.unsplash.com/photo-1581092795442-9ebc7fda4a43?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Steel Stock Area',
    category: 'Materials',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Power Tool Display',
    category: 'Tools',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Safety Equipment',
    category: 'Safety',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Warehouse Dispatch',
    category: 'Logistics',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Construction Supply Yard',
    category: 'Materials',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Workshop Essentials',
    category: 'Tools',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Bulk Order Staging',
    category: 'Logistics',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1000&q=80',
  },
];

export const team = [
  { name: 'Marcus Reed', role: 'Managing Director' },
  { name: 'Elena Carter', role: 'Procurement Lead' },
  { name: 'Dev Patel', role: 'Industrial Tools Specialist' },
  { name: 'Nora Williams', role: 'Contractor Account Manager' },
];
