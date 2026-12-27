# JuCaptain

## JUONE Ecosystem — Captain & Partner Application

**Version:** 1.0.0  
**Application:** JuCaptain  
**MSD Version:** 1.0.0  
**Status:** Development  
**Platform:** Next.js + Capacitor + Firebase

---

## 1. Overview

JuCaptain is the captain and partner application of the JUONE ecosystem.

The application supports partners operating across the following canonical services:

- JURIDE
- JURENTALS
- JULOGISTICS
- JUPARCEL
- JUPACKERS_MOVERS

JuCaptain works with the JUONE ecosystem backend and JuERP for authentication, verification, dispatch, operational workflows, financial processing, notifications, location tracking, and settlement-related operations.

The JUONE Master Specification Document (MSD) is the authoritative source for shared contracts, collection names, field names, status values, module IDs, event names, financial variables, and cross-application behavior.

---

## 2. Architecture

```text
                    JUONE ECOSYSTEM
                           |
             +-------------+-------------+
             |             |             |
          JuOne         JuVendor       JuERP
             |             |             |
             +-------------+-------------+
                           |
                       Firebase
                           |
              +------------+------------+
              |            |            |
         Authentication Firestore    Storage
              |            |            |
              +------------+------------+
                           |
                    Cloud Functions
                           |
              +------------+------------+
              |                         |
          Cashfree                 Google Maps
              |
          Payments /
          Payouts
                           |
                       JuCaptain
                           |
                +----------+----------+
                |          |          |
              Rides     Logistics   Rentals
                |          |
             Delivery   Packers &
                        Movers