---
title: 'Topic 16. Controller and datapath'
description: Summary of Computer Fundamentals topic 16 for revision.
sidebar:
  label: '16. Controller and datapath'
  order: 16
---

## Two halves

- [[camino-de-datos|Datapath]]: it stores and computes.
- [[controlador|Controller]]: a state machine that decides what is done in each cycle.
- [[ordenes|Orders]]: from the controller to the datapath. [[condiciones|Conditions]]: the other way.

## Reading it

- [[grafo-con-ordenes|Graph]]: inside the state, the orders that are 1; on the arrows, the conditions.
- [[seguir-la-ejecucion|Execution]]: what is ordered in one state is seen in the next cycle.
- [[condicion-con-el-valor-de-antes|Conditions]]: they are looked at with the values before the edge.

## Building it

- [[tabla-de-ordenes|Order table]]: the output of the controller, by states.
- [[compartir-un-bloque|Sharing]]: a multiplexer in front of the adder; not possible within the same cycle.
- [[disenar-las-dos-mitades|Steps]]: what to store, what to operate, what to ask, graph and test.
- [[camino-de-la-media|Example]]: the average of four temperatures.
