import { Component } from '@angular/core';

@Component({
  selector: 'app-committee-members',
  templateUrl: './committee-members.component.html',
  styleUrls: ['./committee-members.component.css']
})
export class CommitteeMembersComponent {
  members = [
     {
      name: 'प्रो. विद्या भूषण पांडेय',
      role: 'आचार्य',
      photo: 'assets/images/roshu.jpeg'
    },
     {
      name: 'गौरी शंकर सिंह',
      role: 'मुख्य पुजारी',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री राधे सिंह',
      role: 'अध्यक्ष',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री राम विलास प्रसाद सिंह',
      role: 'उपाध्यक्ष',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'डॉ योगेंद्र सिंह',
      role: 'सचिव',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री संजय सिंह',
      role: 'कोषाध्यक्ष',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री राजीव कुमार',
      role: 'ऑनलाइन कोषाध्यक्ष ',
      photo: 'assets/images/roshu.jpeg'
    },
    {
      name: 'श्री पंजाबी सिंह',
      role: 'संरक्षक सह अभिभावक सदस्य',
      photo: 'assets/images/roshu.jpeg'
    },
     {
      name: 'श्री राम सिंह',
      role: 'संरक्षक सह अभिभावक सदस्य',
      photo: 'assets/images/roshu.jpeg'
    },
     {
      name: 'श्री नवल किशोर सिंह',
      role: 'संरक्षक सह अभिभावक सदस्य',
      photo: 'assets/images/roshu.jpeg'
    },
     {
      name: 'श्री सीता राम सिंह',
      role: 'संरक्षक सह अभिभावक सदस्य',
      photo: 'assets/images/roshu.jpeg'
    },
     {
      name: 'श्री सुरेंद्र सिंह',
      role: 'संरक्षक सह अभिभावक सदस्य',
      photo: 'assets/images/roshu.jpeg'
    },
     {
      name: 'श्री इंद्र देव सिंह',
      role: 'संरक्षक सह अभिभावक सदस्य',
      photo: 'assets/images/roshu.jpeg'
    }
  ];
}