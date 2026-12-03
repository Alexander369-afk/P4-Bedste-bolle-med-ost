import {Chart} from "chart.js";

const ctx = document.getElementById("#bmoScore");

new Chart(ctx, {
    type: 'line',
    data: {
        labels: [''],