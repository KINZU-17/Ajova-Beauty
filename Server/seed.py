BRANCHES = [
    {"id":"barber","name":"Ajova Barber","kind":"Barber shop","street":"Mwananchi Rd, Syokimau","map":{"lat":-1.3626019,"lng":36.9223147},"phone":{"tel":"+254756527752","wa":"254756527752","display":"0756 527 752"},"groupIds":["barber"]},
    {"id":"salon","name":"Ajova Salon","kind":"Hair salon","street":"Mwananchi Rd, Syokimau","map":{"lat":-1.3626019,"lng":36.9223147},"phone":{"tel":"+254756527752","wa":"254756527752","display":"0756 527 752"},"groupIds":["salon"]},
    {"id":"studio","name":"Ajova Studio","kind":"Nails, tattoos & the full edit","street":"Katani Rd, Syokimau","map":{"lat":-1.3728251,"lng":36.9347159},"phone":{"tel":"+254184604177","wa":"254184604177","display":"0184 604 177"},"groupIds":["nails","eyes","ink","self","salon","barber"]},
]

GROUPS = [
    {"id":"nails","title":"Nails and extensions","kicker":"The nail edit","services":[
        {"id":"manicure","name":"Manicure","detail":"Groomed nails and cuticles, finished your way.","price":None,"duration":None},
        {"id":"pedicure","name":"Pedicure","detail":"A considered refresh for feet and toes.","price":None,"duration":None},
        {"id":"acrylic","name":"Acrylic","detail":"Structured length with your preferred shape.","price":None,"duration":None},
        {"id":"gumgel","name":"Gumgel","detail":"Sculpted extensions with a tailored finish.","price":None,"duration":None},
        {"id":"nail-art","name":"Nail art","detail":"From subtle accents to a full statement set.","price":None,"duration":None}]},
    {"id":"eyes","title":"Lashes and brows","kicker":"The eye edit","services":[
        {"id":"lash-extensions","name":"Eyelash extensions","detail":"From soft and fluttery to a fuller finish.","price":None,"duration":None},
        {"id":"lash-refill","name":"Lash refill","detail":"Ask your artist when to return and how to keep the look.","price":None,"duration":None},
        {"id":"microshading","name":"Eyebrow microshading","detail":"Shape and tone, discussed in consultation.","price":None,"duration":None}]},
    {"id":"ink","title":"Skin and body art","kicker":"Skin and self-expression","services":[
        {"id":"facial","name":"Skincare facial","detail":"A skin ritual chosen after a short consultation.","price":None,"duration":None},
        {"id":"temp-tattoo","name":"Temporary tattoo","detail":"Try a new detail with a non-permanent design.","price":None,"duration":None},
        {"id":"tattoo","name":"Permanent tattoo","detail":"Design and placement planned with your artist.","price":None,"duration":None}]},
    {"id":"self","title":"Piercings and dreadlocks","kicker":"Individual expression","services":[
        {"id":"ear-piercing","name":"Ear piercing","detail":"Placement, jewellery and care, talked through before you begin.","price":None,"duration":None},
        {"id":"body-piercing","name":"Body piercing","detail":"Ask about age, ID, suitability and healing before booking.","price":None,"duration":None},
        {"id":"dreadlocks","name":"Dreadlocks","detail":"Speak with the studio about starting or maintaining your locs.","price":None,"duration":None}]},
    {"id":"salon","title":"Hair salon","kicker":"Ajova Salon","services":[
        {"id":"blowdry","name":"Wash and blow-dry","detail":"A clean wash and a finish that holds.","price":None,"duration":None},
        {"id":"braiding","name":"Braiding","detail":"Tell us the style you want and how long you can stay.","price":None,"duration":None},
        {"id":"treatment","name":"Hair treatment","detail":"Care chosen for what your hair needs that day.","price":None,"duration":None},
        {"id":"styling","name":"Styling","detail":"Set, finish or an occasion look.","price":None,"duration":None}]},
    {"id":"barber","title":"Barber","kicker":"Ajova Barber","services":[
        {"id":"haircut","name":"Haircut","detail":"Clean fade, shape and finish.","price":None,"duration":None},
        {"id":"beard","name":"Beard trim","detail":"Lined, even and tidy.","price":None,"duration":None},
        {"id":"shave","name":"Shave","detail":"A close, considered shave.","price":None,"duration":None},
        {"id":"lineup","name":"Line-up","detail":"Edges cleaned with precision.","price":None,"duration":None}]},
]


STAFF = [
    {"id":"barber-1","name":"Ajova Barber Team","branchId":"barber","specialties":["haircut","beard","lineup"]},
    {"id":"salon-1","name":"Ajova Salon Team","branchId":"salon","specialties":["blowdry","braiding","treatment","styling"]},
    {"id":"studio-1","name":"Ajova Studio Team","branchId":"studio","specialties":["manicure","lashes","facial","tattoo","piercing"]},
]


def create_seed_data():
    return {"branches": BRANCHES, "groups": GROUPS, "staff": STAFF, "bookings": [], "payments": []}
