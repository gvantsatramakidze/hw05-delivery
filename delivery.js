const ordertotal = 0;
const distanceKm = 6;
const ismember = false;
const basefee = 3 + distanceKm * 0.5;
let deliveryfee = 0;

if (ismember || ordertotal >=50)
deliveryfee = 0;
else{deliveryfee = basefee};
let statustext = " ";
switch (deliveryfee) {
    case 0:
        statustext="free delivery";
        break;

    default:
        statustext = `delivery fee is $${deliveryfee}`
        break;
}
console.log(`order: $${ordertotal}, distance: ${distanceKm} km, member: ${ismember} -> ${statustext}`);

